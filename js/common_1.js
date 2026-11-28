function loadMenu1() {	
    var i,iLink
    var dirN ="/leacoast2/"
    var ftpadd='ftp://leacoast:4leacoast@141.163.64.34/array1/webdata/LC2Data/'
    var tLink= new Array
    var docName, baseLink;
    tLink=Array(
    ["Welcome","index"],
    ["Summary","summary"],
    ["Objectives/Methodolgy","objectives"],
    ["Fieldwork","fieldwork"],
    ["Numerical Modelling","modelling"],
    ["Publications","publication"],
    ["Data (Restricted)","data/index"]
    );
    iLink=tLink.length;

    docName=document.location.href;
    if(docName.indexOf(".htm")<0) docName=docName+"index.htm";

    baseLink=docName.substring(0,docName.indexOf(dirN))+dirN;
    for (i=0;i<iLink;i++) { 
        document.write('<tr> <td align="right" class="underlined">');
        if (docName.indexOf(dirN+tLink[i][1])<0) {
        document.writeln('<a href="'+baseLink+tLink[i][1]+'.htm">' + tLink[i][0] + '</a>')
        }
        else {
        document.write('<strong>'+tLink[i][0]+'</strong>')
        }
        document.write('</td> </tr>');	  
    };

    

  const list = document.createElement('ul');
  list.innerHTML = '<li>From JS file</li><li>Dynamic</li>';
  document.getElementById('container').appendChild(list);
}
loadMenu1();