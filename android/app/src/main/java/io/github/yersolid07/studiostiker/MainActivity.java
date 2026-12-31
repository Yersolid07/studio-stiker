package io.github.yersolid07.studiostiker;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.graphics.Color;
import android.media.MediaScannerConnection;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.util.Log;
import android.webkit.ConsoleMessage;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

/** Membungkus studio web (folder docs) dan menghubungkannya ke WhatsApp. */
public class MainActivity extends Activity {
    // Domain yang dicadangkan Google untuk isi aplikasi; https dibutuhkan WebCodecs dan mikrofon.
    private static final String HOST = "appassets.androidplatform.net";
    private static final int PILIH = 1, MIK = 2, TAMBAH = 200, TULIS = 3;
    private static final String WA = "com.whatsapp", WAB = "com.whatsapp.w4b";
    private static final int[] VERSI_SUARA = {2, 26, 48, 10};

    private WebView web;
    private ValueCallback<Uri[]> pilihan;
    private PermissionRequest mik;
    private String paketDikirim;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        if (Build.VERSION.SDK_INT < 29 && checkSelfPermission(Manifest.permission.WRITE_EXTERNAL_STORAGE) != PackageManager.PERMISSION_GRANTED)
            requestPermissions(new String[]{Manifest.permission.WRITE_EXTERNAL_STORAGE}, TULIS);
        try {
            web = new WebView(this);
        } catch (RuntimeException e) {
            Toast.makeText(this, "Pasang atau perbarui Android System WebView di Play Store dulu.", Toast.LENGTH_LONG).show();
            finish();
            return;
        }
        WebView.setWebContentsDebuggingEnabled(BuildConfig.DEBUG);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);
        web.setBackgroundColor(Color.rgb(246, 207, 220));
        web.setOverScrollMode(WebView.OVER_SCROLL_NEVER);
        web.addJavascriptInterface(new Jembatan(), "StikerApp");
        web.setWebViewClient(new Klien());
        web.setWebChromeClient(new Krom());
        setContentView(web);
        web.loadUrl("https://" + HOST + "/index.html");
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (web != null) web.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
    }

    @Override
    protected void onDestroy() {
        if (web != null) {
            web.destroy();
            web = null;
        }
        super.onDestroy();
    }

    @Override
    public void onBackPressed() {
        if (web == null) {
            super.onBackPressed();
            return;
        }
        web.evaluateJavascript("(()=>{const d=document.querySelector('dialog[open]');if(!d)return 0;(d.querySelector('[data-s=back]')||d.querySelector('[data-s=x]')||{click(){d.close()}}).click();return 1})()",
                r -> { if (!"1".equals(r)) moveTaskToBack(true); });
    }

    private static String tipe(String n) {
        String e = n.substring(n.lastIndexOf('.') + 1);
        switch (e) {
            case "html": return "text/html";
            case "js": return "text/javascript";
            case "css": return "text/css";
            case "webp": return "image/webp";
            case "png": return "image/png";
            case "jpg": return "image/jpeg";
            case "svg": return "image/svg+xml";
            case "mp3": return "audio/mpeg";
            case "woff2": return "font/woff2";
            case "webmanifest": return "application/manifest+json";
            default: return "application/octet-stream";
        }
    }

    private final class Klien extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (!HOST.equals(u.getHost())) return null;
            List<String> j = u.getPathSegments();
            String jalur = j.isEmpty() ? "index.html" : String.join("/", j);
            if (!jalur.contains("..")) try {
                InputStream i = j.size() == 3 && j.get(0).equals("paket")
                        ? new FileInputStream(new File(Paket.folder(MainActivity.this, j.get(1)), j.get(2)))
                        : getAssets().open("web/" + jalur);
                boolean teks = jalur.endsWith(".html") || jalur.endsWith(".js");
                return new WebResourceResponse(tipe(jalur), teks ? "utf-8" : null, 200, "OK", Collections.singletonMap("Cache-Control", "no-cache"), i);
            } catch (IOException ignored) { }
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            if (HOST.equals(r.getUrl().getHost())) return false;
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl()));
            } catch (ActivityNotFoundException ignored) { }
            return true;
        }

        @Override
        public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
            v.destroy();
            web = null;
            Toast.makeText(MainActivity.this, "Memori HP penuh, studio dimuat ulang.", Toast.LENGTH_LONG).show();
            recreate();
            return true;
        }
    }

    private final class Krom extends WebChromeClient {
        @Override
        public boolean onConsoleMessage(ConsoleMessage m) {
            Log.i("StudioStiker", m.messageLevel() + " " + m.message() + " @" + m.lineNumber());
            return true;
        }

        @Override
        public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
            if (pilihan != null) pilihan.onReceiveValue(null);
            pilihan = cb;
            List<String> t = new ArrayList<>();
            for (String a : p.getAcceptTypes()) for (String x : a.split(",")) if (x.contains("/")) t.add(x.trim());
            Intent i = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType(t.size() == 1 ? t.get(0) : "*/*");
            if (t.size() > 1) i.putExtra(Intent.EXTRA_MIME_TYPES, t.toArray(new String[0]));
            try {
                startActivityForResult(i, PILIH);
            } catch (ActivityNotFoundException e) {
                pilihan = null;
                return false;
            }
            return true;
        }

        @Override
        public void onPermissionRequest(PermissionRequest r) {
            boolean suara = false;
            for (String x : r.getResources()) suara |= x.equals(PermissionRequest.RESOURCE_AUDIO_CAPTURE);
            if (!suara || !HOST.equals(r.getOrigin().getHost())) r.deny();
            else if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED)
                r.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
            else {
                mik = r;
                requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, MIK);
            }
        }
    }

    @Override
    public void onRequestPermissionsResult(int kode, String[] izin, int[] hasil) {
        if (kode != MIK || mik == null) return;
        if (hasil.length > 0 && hasil[0] == PackageManager.PERMISSION_GRANTED) mik.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
        else mik.deny();
        mik = null;
    }

    @Override
    protected void onActivityResult(int kode, int hasil, Intent data) {
        super.onActivityResult(kode, hasil, data);
        if (kode == PILIH && pilihan != null) {
            pilihan.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(hasil, data));
            pilihan = null;
        } else if (kode == TAMBAH) {
            String galat = data == null ? null : data.getStringExtra("validation_error");
            boolean ok = hasil == RESULT_OK || (galat == null && (terpasang(WA, paketDikirim) || terpasang(WAB, paketDikirim)));
            if (galat != null) Log.e("StudioStiker", "Ditolak WhatsApp: " + galat);
            js("hasilWA(" + JSONObject.quote(ok ? "ok" : "batal") + "," + JSONObject.quote(galat == null ? "" : galat) + ")");
        }
    }

    private void js(String s) {
        if (web != null) web.evaluateJavascript(s, null);
    }

    private String versi(String paket) {
        try {
            ApplicationInfo a = getPackageManager().getApplicationInfo(paket, 0);
            return a.enabled ? String.valueOf(getPackageManager().getPackageInfo(paket, 0).versionName) : null;
        } catch (PackageManager.NameNotFoundException e) {
            return null;
        }
    }

    static boolean cukupBaru(String v) {
        String[] a = v.split("[^0-9]+");
        for (int i = 0; i < VERSI_SUARA.length; i++) {
            int n;
            try {
                n = i < a.length ? Integer.parseInt(a[i]) : 0;
            } catch (NumberFormatException e) {
                return true;
            }
            if (n != VERSI_SUARA[i]) return n > VERSI_SUARA[i];
        }
        return true;
    }

    /** Menanyakan ke WhatsApp apakah paket ini sudah ditambahkan. */
    private boolean terpasang(String paket, String id) {
        if (id == null || versi(paket) == null) return false;
        Uri u = new Uri.Builder().scheme("content").authority(paket + ".provider.sticker_whitelist_check").appendPath("is_whitelisted")
                .appendQueryParameter("authority", PenyediaStiker.OTORITAS).appendQueryParameter("identifier", id).build();
        try (Cursor c = getContentResolver().query(u, null, null, null, null)) {
            return c != null && c.moveToFirst() && c.getInt(c.getColumnIndexOrThrow("result")) == 1;
        } catch (RuntimeException e) {
            return false;
        }
    }

    /** Fungsi yang dipanggil dari halaman studio sebagai StikerApp.*; berjalan di luar thread utama. */
    private final class Jembatan {
        @JavascriptInterface
        public String tambah(String nama, String gambar, String suara, String ikon) {
            try {
                String id = Paket.tambah(MainActivity.this, nama, buka(gambar), buka(suara), buka(ikon));
                kabari(id);
                return new JSONObject().put("paket", id).toString();
            } catch (IOException | JSONException | IllegalArgumentException e) {
                return "{\"galat\":" + JSONObject.quote(String.valueOf(e.getMessage())) + "}";
            }
        }

        @JavascriptInterface
        public String daftar() {
            return Paket.baca(MainActivity.this).toString();
        }

        @JavascriptInterface
        public void hapus(String id, String berkas) {
            try {
                Paket.hapus(MainActivity.this, id, berkas);
                kabari(id);
            } catch (IOException | JSONException e) {
                Log.e("StudioStiker", "hapus", e);
            }
        }

        @JavascriptInterface
        public String kirim(String id) {
            JSONArray semua = Paket.baca(MainActivity.this);
            JSONObject p = Paket.cari(semua, id);
            if (p == null) return "Paketnya tidak ditemukan. Buat stikernya sekali lagi.";
            String a = versi(WA), b = versi(WAB);
            if (a == null && b == null) return "WhatsApp belum terpasang di HP ini.";
            boolean lama = (a == null || !cukupBaru(a)) && (b == null || !cukupBaru(b));
            Intent i = new Intent("com.whatsapp.intent.action.ENABLE_STICKER_PACK")
                    .putExtra("sticker_pack_id", id)
                    .putExtra("sticker_pack_authority", PenyediaStiker.OTORITAS)
                    .putExtra("sticker_pack_name", p.optString("nama"));
            Intent buka = a != null && b != null ? Intent.createChooser(i, "Tambah ke") : i.setPackage(a != null ? WA : WAB);
            runOnUiThread(() -> {
                paketDikirim = id;
                if (lama) Toast.makeText(MainActivity.this, "Perbarui WhatsApp di Play Store supaya stikernya bersuara.", Toast.LENGTH_LONG).show();
                try {
                    startActivityForResult(buka, TAMBAH);
                } catch (ActivityNotFoundException | SecurityException e) {
                    js("hasilWA('batal','versi WhatsApp ini belum mendukung paket stiker')");
                }
            });
            return "ok";
        }

        @JavascriptInterface
        public String unduh(String nama, String mime, String isi) {
            try {
                simpan(nama, mime, buka(isi));
                return "ok";
            } catch (IOException | RuntimeException e) {
                return String.valueOf(e.getMessage());
            }
        }

        @JavascriptInterface
        public String bagikan(String nama, String mime, String isi) {
            try {
                Uri u = simpan(nama, mime, buka(isi));
                Intent i = new Intent(Intent.ACTION_SEND).setType(jenis(mime)).putExtra(Intent.EXTRA_STREAM, u).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                i.setClipData(ClipData.newRawUri(null, u));
                runOnUiThread(() -> startActivity(Intent.createChooser(i, "Kirim stiker")));
                return "ok";
            } catch (IOException | RuntimeException e) {
                return String.valueOf(e.getMessage());
            }
        }
    }

    private void kabari(String id) {
        ContentResolver r = getContentResolver();
        Uri u = Uri.parse("content://" + PenyediaStiker.OTORITAS);
        r.notifyChange(Uri.withAppendedPath(u, "metadata"), null);
        r.notifyChange(Uri.withAppendedPath(u, "metadata/" + id), null);
        r.notifyChange(Uri.withAppendedPath(u, "stickers/" + id), null);
    }

    private static byte[] buka(String s) {
        return Base64.decode(s, Base64.DEFAULT);
    }

    private static String jenis(String mime) {
        int k = mime.indexOf(';');
        return k < 0 ? mime : mime.substring(0, k).trim();
    }

    /** Menyimpan ke galeri, folder "Studio Stiker". */
    private Uri simpan(String nama, String mime, byte[] isi) throws IOException {
        String m = jenis(mime);
        boolean video = m.startsWith("video/");
        String induk = video ? Environment.DIRECTORY_MOVIES : Environment.DIRECTORY_PICTURES;
        if (Build.VERSION.SDK_INT >= 29) {
            ContentResolver r = getContentResolver();
            ContentValues v = new ContentValues();
            v.put(MediaStore.MediaColumns.DISPLAY_NAME, nama);
            v.put(MediaStore.MediaColumns.MIME_TYPE, m);
            v.put(MediaStore.MediaColumns.RELATIVE_PATH, induk + "/Studio Stiker");
            v.put(MediaStore.MediaColumns.IS_PENDING, 1);
            Uri u = r.insert(video ? MediaStore.Video.Media.EXTERNAL_CONTENT_URI : MediaStore.Images.Media.EXTERNAL_CONTENT_URI, v);
            if (u == null) throw new IOException("galeri tidak bisa dibuka");
            try (OutputStream o = r.openOutputStream(u)) {
                if (o == null) throw new IOException("galeri tidak bisa ditulis");
                o.write(isi);
            } catch (IOException e) {
                r.delete(u, null, null);
                throw e;
            }
            v.clear();
            v.put(MediaStore.MediaColumns.IS_PENDING, 0);
            r.update(u, v, null, null);
            return u;
        }
        File d = new File(Environment.getExternalStoragePublicDirectory(induk), "Studio Stiker");
        if (!d.isDirectory() && !d.mkdirs()) throw new IOException("izin penyimpanan belum diberikan");
        File f = new File(d, System.currentTimeMillis() + "-" + nama);
        try (FileOutputStream o = new FileOutputStream(f)) {
            o.write(isi);
        }
        Uri[] h = new Uri[1];
        CountDownLatch t = new CountDownLatch(1);
        MediaScannerConnection.scanFile(this, new String[]{f.getPath()}, new String[]{m}, (x, u) -> {
            h[0] = u;
            t.countDown();
        });
        try {
            t.await(5, TimeUnit.SECONDS);
        } catch (InterruptedException ignored) { }
        if (h[0] == null) throw new IOException("galeri belum memuat filenya");
        return h[0];
    }
}
