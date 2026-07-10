
const btnbiodata = document.getElementById ("btnbiodata");
const btnsekolah = document.getElementById ("btnsekolah");
const btnskill = document.getElementById ("btnskill");
const btnproject = document.getElementById ("btnproject");
const btnsertifikat = document.getElementById ("btnsertifikat");
const btnsosmed = document.getElementById ("btnsosmed");
const btnkontak = document.getElementById ("btnkontak");



btnbiodata.addEventListener ("click" , function(){
    window.location.href = "biodata.html";
});

btnsekolah.addEventListener ("click" , function(){
    window.location.href = "riwayat_sekolah.html";
});

btnskill.addEventListener ("click" , function(){
    window.location.href = "skill.html";
});

btnproject.addEventListener ("click" , function(){
    window.location.href = "project.html";
});

btnsertifikat.addEventListener ("click" , function(){
    window.location.href = "sertifikat.html";
});

btnsosmed.addEventListener ("click" , function(){
    window.location.href = "sosial_media.html";
});

btnkontak.addEventListener ("click" , function(){
    window.location.href = "kontak.html";
})

