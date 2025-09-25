function $(str){
    return document.getElementById(str);
}

function kereses(){
    let keresett = $('input-zene').value;
    keresett = keresett.trim();
    keresett = keresett.replaceAll(' ','+')

    const url = `https://itunes.apple.com/search?term=${keresett}&media=music&limit=200`

    fetch(url)
    .then(respons => respons.json())
    .then(datas => {
        //console.log(datas);
        const results = datas.results;
        for(let i = 0; i < results.length; i++){
            newTableRow(results[i].artistName, results[i].trackName, results[i].releaseDate.substring(0,4), results[i].primaryGenreName);
        }
    })
    .catch( error => {
        console.log(error)
    });
};
function newTableRow(eloado, cim, ev, tipus){
    let tabodyrow = document.createElement("tr");
    let tdEloado = document.createElement("td");
    let tdCim = document.createElement("td");
    let tdEv = document.createElement("td");
    let tdTipus = document.createElement("td");


    tdEloado.innerHTML = eloado;
    tdCim.innerHTML = cim;
    tdEv.innerHTML = ev;
    tdTipus.innerHTML = tipus;

    tabodyrow.appendChild(tdEloado);
    tabodyrow.appendChild(tdCim);
    tabodyrow.appendChild(tdEv);
    tabodyrow.appendChild(tdTipus);
    $('zenek').appendChild(tabodyrow);
}
$('btn-kereses').addEventListener('click', kereses);

$('input-zene').addEventListener('keypress', (e) => {
    if(e.key == 'Enter'){
        kereses();
    }
});


