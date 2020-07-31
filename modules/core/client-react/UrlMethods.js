const convertTitleToUrlCode = (title) =>{
    var titleA = title.split(' ');
    titleA.map((t, i)=>{
      titleA[i] = t.toLowerCase();
    })
    var tLength = titleA.length;
    // titleA[tLength-1] = ''; 
    titleA = titleA.join('-');
    titleA = titleA.replace('.', '-');
    titleA = titleA.replace('/', '-');
    return titleA;

  }

export default convertTitleToUrlCode;