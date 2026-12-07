$(document).ready(function() {
    // 1. Tampilkan semua gambar dengan efek fade-in saat halaman dimuat
    $(".gallery img").fadeIn(1000);

    // 2. Saat gambar diklik, tampilkan deskripsi di kiri dan foto di kanan dalam modal
    $(".gallery img").click(function() {
        var imgSrc = $(this).attr("src");
        var nama = $(this).data("nama");
        var angkatan = $(this).data("angkatan");
        var prodi = $(this).data("prodi");
        var deskripsi = $(this).data("deskripsi");

        $("#modalImage").attr("src", imgSrc);
        $("#modalNama").text(nama);
        $("#modalAngkatan").text(angkatan);
        $("#modalProdi").text(prodi);
        $("#modalDeskripsi").text(deskripsi);

        $("#imageModal").fadeIn(300);
    });

    // 3a. Tutup modal saat tombol "Close" diklik
    $("#closeModal").click(function() {
        $("#imageModal").fadeOut(300);
    });

    // 3b. Tutup modal saat mengklik area di luar kotak modal
    $("#imageModal").click(function(event) {
        if ($(event.target).is("#imageModal")) {
            $("#imageModal").fadeOut(300);
        }
    });
});