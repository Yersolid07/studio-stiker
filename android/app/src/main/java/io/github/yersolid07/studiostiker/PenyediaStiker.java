package io.github.yersolid07.studiostiker;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.content.Context;
import android.content.res.AssetFileDescriptor;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.File;
import java.io.FileNotFoundException;
import java.util.List;

/**
 * Menyajikan paket ke WhatsApp. Nama kolom dan alamat mengikuti kontrak di github.com/WhatsApp/stickers;
 * jangan diubah karena WhatsApp membacanya apa adanya.
 */
public class PenyediaStiker extends ContentProvider {
    static final String OTORITAS = BuildConfig.APPLICATION_ID + ".stiker";
    private static final String SITUS = "https://yersolid07.github.io/studio-stiker/";

    @Override
    public boolean onCreate() {
        return true;
    }

    @Override
    public Cursor query(Uri uri, String[] projection, String selection, String[] args, String sort) {
        List<String> j = uri.getPathSegments();
        Context c = getContext();
        if (c == null || j.isEmpty()) throw new IllegalArgumentException("URI tidak dikenal: " + uri);
        try {
            JSONArray semua = Paket.baca(c);
            MatrixCursor k;
            if (j.get(0).equals("metadata") && j.size() <= 2) {
                k = new MatrixCursor(new String[]{"sticker_pack_identifier", "sticker_pack_name", "sticker_pack_publisher", "sticker_pack_icon",
                        "android_play_store_link", "ios_app_download_link", "sticker_pack_publisher_email", "sticker_pack_publisher_website",
                        "sticker_pack_privacy_policy_website", "sticker_pack_license_agreement_website", "image_data_version",
                        "whatsapp_will_not_cache_stickers", "animated_sticker_pack"});
                for (int i = 0; i < semua.length(); i++) {
                    JSONObject p = semua.getJSONObject(i);
                    if (j.size() == 2 && !p.getString("id").equals(j.get(1))) continue;
                    k.addRow(new Object[]{p.getString("id"), p.getString("nama"), "Studio Stiker", "ikon.png", "", "", "", SITUS, "", "", p.getString("versi"), 0, 1});
                }
            } else if (j.get(0).equals("stickers") && j.size() == 2) {
                k = new MatrixCursor(new String[]{"sticker_file_name", "sticker_emoji", "sticker_accessibility_text", "sticker_sound_file_name"});
                JSONObject p = Paket.cari(semua, j.get(1));
                if (p != null) {
                    JSONArray s = Paket.isi(p);
                    for (int i = 0; i < s.length(); i++) {
                        JSONObject x = s.getJSONObject(i);
                        k.addRow(new Object[]{x.getString("berkas"), "😂,❤️", x.optString("nama"), x.getString("suara")});
                    }
                }
            } else throw new IllegalArgumentException("URI tidak dikenal: " + uri);
            k.setNotificationUri(c.getContentResolver(), uri);
            return k;
        } catch (JSONException e) {
            throw new IllegalStateException(e);
        }
    }

    @Override
    public AssetFileDescriptor openAssetFile(Uri uri, String mode) throws FileNotFoundException {
        ParcelFileDescriptor f = openFile(uri, mode);
        return new AssetFileDescriptor(f, 0, f.getStatSize());
    }

    @Override
    public ParcelFileDescriptor openFile(Uri uri, String mode) throws FileNotFoundException {
        List<String> j = uri.getPathSegments();
        Context c = getContext();
        if (c == null || j.size() != 3 || !j.get(0).equals("stickers_asset")) throw new FileNotFoundException(uri.toString());
        // Hanya file yang benar-benar terdaftar di paket yang boleh dibuka.
        JSONObject p = Paket.cari(Paket.baca(c), j.get(1));
        boolean ada = p != null && j.get(2).equals("ikon.png");
        if (p != null && !ada) try {
            JSONArray s = Paket.isi(p);
            for (int i = 0; i < s.length() && !ada; i++) {
                JSONObject x = s.getJSONObject(i);
                ada = j.get(2).equals(x.getString("berkas")) || j.get(2).equals(x.getString("suara"));
            }
        } catch (JSONException e) {
            throw new FileNotFoundException(e.getMessage());
        }
        if (!ada) throw new FileNotFoundException(uri.toString());
        return ParcelFileDescriptor.open(new File(Paket.folder(c, j.get(1)), j.get(2)), ParcelFileDescriptor.MODE_READ_ONLY);
    }

    @Override
    public String getType(Uri uri) {
        List<String> j = uri.getPathSegments();
        if (j.isEmpty()) return null;
        String d = "/vnd." + OTORITAS + ".";
        switch (j.get(0)) {
            case "metadata":
                return "vnd.android.cursor." + (j.size() == 1 ? "dir" : "item") + d + "metadata";
            case "stickers":
                return "vnd.android.cursor.dir" + d + "stickers";
            case "stickers_asset":
                String n = String.valueOf(uri.getLastPathSegment());
                return n.endsWith(".webp") ? "image/webp" : n.endsWith(".opus") ? "audio/ogg" : "image/png";
            default:
                return null;
        }
    }

    @Override
    public Uri insert(Uri uri, ContentValues v) {
        throw new UnsupportedOperationException();
    }

    @Override
    public int delete(Uri uri, String s, String[] a) {
        throw new UnsupportedOperationException();
    }

    @Override
    public int update(Uri uri, ContentValues v, String s, String[] a) {
        throw new UnsupportedOperationException();
    }
}
