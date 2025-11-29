document.querySelectorAll('.item').forEach(item => {
  item.onclick = () => {
    document.getElementById('lb-img').src = item.dataset.full;
    document.getElementById('lb-title').textContent = item.dataset.title;

    EXIF.getData(item.querySelector('img'), function() {
      let html = "";
      ["Model","FNumber","ExposureTime","ISOSpeedRatings","FocalLength","DateTimeOriginal"].forEach(tag => {
        let val = EXIF.getTag(this, tag);
        if(val){
          if(tag==="FNumber") val="f/"+val;
          if(tag==="ExposureTime" && val<1) val="1/"+Math.round(1/val);
          if(tag==="FocalLength") val+="mm";
          html += `<p><strong>${tag}:</strong> ${val}</p>`;
        }
      });
      document.getElementById('exif-data').innerHTML = html || "<p>Không có EXIF</p>";
    });

    document.getElementById('lightbox').classList.add('active');
  };
});

document.querySelector('.close').onclick = () => document.getElementById('lightbox').classList.remove('active');
document.getElementById('lightbox').onclick = e => { if(e.target.id==='lightbox') document.getElementById('lightbox').classList.remove('active'); };