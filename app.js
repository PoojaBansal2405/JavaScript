let smallImages=document.getElementsByClassName("oldImg");
// for(let i=0;i<smallImages.length;i++){
//     console.dir(smallImages[i].src);
// }
for(let i=0;i<smallImages.length;i++){
    smallImages[i].src="C:\users\pooja\OneDrive\Desktop\spiderman_img.png";
    console.log(`value of image no. ${i} is changed`);
}