package io.github.yersolid07.studiostiker;

import android.content.Context;
import android.util.AtomicFile;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;

/** Penyimpanan paket stiker di memori internal aplikasi. */
final class Paket {
    static final int MIN = 3, MAKS = 30;
    private static final Object KUNCI = new Object();

    private Paket() {}

    static File folder(Context c, String id) {
        return new File(new File(c.getFilesDir(), "paket"), id);
    }

    static JSONArray baca(Context c) {
        synchronized (KUNCI) {
            AtomicFile f = new AtomicFile(new File(c.getFilesDir(), "paket.json"));
            if (!f.getBaseFile().exists()) return new JSONArray();
            try {
                return new JSONArray(new String(f.readFully(), StandardCharsets.UTF_8));
            } catch (IOException | JSONException e) {
                return new JSONArray();
            }
        }
    }

    private static void simpan(Context c, JSONArray a) throws IOException {
        AtomicFile f = new AtomicFile(new File(c.getFilesDir(), "paket.json"));
        FileOutputStream o = f.startWrite();
        try {
            o.write(a.toString().getBytes(StandardCharsets.UTF_8));
            f.finishWrite(o);
        } catch (IOException e) {
            f.failWrite(o);
            throw e;
        }
    }

    static JSONObject cari(JSONArray a, String id) {
        for (int i = 0; i < a.length(); i++) {
            JSONObject p = a.optJSONObject(i);
            if (p != null && p.optString("id").equals(id)) return p;
        }
        return null;
    }

    /** Menambahkan satu stiker ke paket yang masih muat, atau ke paket baru. Mengembalikan id paket. */
    static String tambah(Context c, String nama, byte[] gambar, byte[] suara, byte[] ikon) throws IOException, JSONException {
        if (gambar.length == 0 || gambar.length > 500 * 1024) throw new IOException("Ukuran gambar melebihi 500 KB. Pilih kualitas yang lebih rendah.");
        if (suara.length == 0 || suara.length > 256 * 1024) throw new IOException("Ukuran suara melebihi 256 KB.");
        if (ikon.length == 0 || ikon.length > 50 * 1024) throw new IOException("Ikon paket melebihi 50 KB.");
        synchronized (KUNCI) {
            JSONArray semua = baca(c);
            JSONObject p = semua.length() > 0 ? semua.getJSONObject(semua.length() - 1) : null;
            if (p == null || p.getJSONArray("stiker").length() >= MAKS) {
                int no = p == null ? 1 : p.optInt("no", semua.length()) + 1;
                String id = "paket_" + Long.toString(System.currentTimeMillis(), 36);
                p = new JSONObject().put("id", id).put("no", no)
                        .put("nama", no == 1 ? "Stiker buatanku" : "Stiker buatanku " + no)
                        .put("stiker", new JSONArray());
                File d = folder(c, id);
                if (!d.isDirectory() && !d.mkdirs()) throw new IOException("Memori HP tidak bisa ditulis.");
                tulis(new File(d, "ikon.png"), ikon);
                for (int i = 1; i < MIN; i++) {
                    salin(c, "bonus/bonus" + i + ".webp", new File(d, "bonus" + i + ".webp"));
                    salin(c, "bonus/bonus" + i + ".opus", new File(d, "bonus" + i + ".opus"));
                }
                semua.put(p);
            }
            File d = folder(c, p.getString("id"));
            String s = "s" + Long.toString(System.currentTimeMillis(), 36);
            tulis(new File(d, s + ".webp"), gambar);
            tulis(new File(d, s + ".opus"), suara);
            p.getJSONArray("stiker").put(new JSONObject().put("berkas", s + ".webp").put("suara", s + ".opus").put("nama", nama));
            p.put("versi", String.valueOf(System.currentTimeMillis()));
            simpan(c, semua);
            return p.getString("id");
        }
    }

    static void hapus(Context c, String id, String berkas) throws IOException, JSONException {
        synchronized (KUNCI) {
            JSONArray semua = baca(c);
            JSONObject p = cari(semua, id);
            if (p == null) return;
            JSONArray lama = p.getJSONArray("stiker"), baru = new JSONArray();
            File d = folder(c, id);
            JSONObject buang = null;
            for (int i = 0; i < lama.length(); i++) {
                JSONObject s = lama.getJSONObject(i);
                if (s.optString("berkas").equals(berkas)) buang = s;
                else baru.put(s);
            }
            if (buang == null) return;
            if (baru.length() > 0) {
                p.put("stiker", baru).put("versi", String.valueOf(System.currentTimeMillis()));
                simpan(c, semua);
                hapusFile(new File(d, buang.getString("berkas")));
                hapusFile(new File(d, buang.getString("suara")));
            } else {
                JSONArray sisa = new JSONArray();
                for (int i = 0; i < semua.length(); i++) if (!semua.getJSONObject(i).getString("id").equals(id)) sisa.put(semua.get(i));
                simpan(c, sisa);
                File[] isi = d.listFiles();
                if (isi != null) for (File f : isi) hapusFile(f);
                hapusFile(d);
            }
        }
    }

    /** Isi paket seperti yang dilihat WhatsApp: dilengkapi stiker bonus sampai minimal tiga. */
    static JSONArray isi(JSONObject p) throws JSONException {
        JSONArray asli = p.getJSONArray("stiker"), a = new JSONArray();
        for (int i = 0; i < asli.length(); i++) a.put(asli.get(i));
        for (int i = 1; a.length() < MIN; i++)
            a.put(new JSONObject().put("berkas", "bonus" + i + ".webp").put("suara", "bonus" + i + ".opus").put("nama", "Bonus " + i));
        return a;
    }

    private static void hapusFile(File f) {
        //noinspection ResultOfMethodCallIgnored
        f.delete();
    }

    private static void tulis(File f, byte[] b) throws IOException {
        try (FileOutputStream o = new FileOutputStream(f)) {
            o.write(b);
            o.getFD().sync();
        }
    }

    private static void salin(Context c, String aset, File ke) throws IOException {
        try (InputStream i = c.getAssets().open(aset); FileOutputStream o = new FileOutputStream(ke)) {
            byte[] b = new byte[16384];
            for (int n; (n = i.read(b)) > 0; ) o.write(b, 0, n);
        }
    }
}
