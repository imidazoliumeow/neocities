const datetracker = document.getElementById('display_time');
const hounumber = document.getElementById('display_hou');
const wuhou = document.getElementById('display_wuhou');
async function getPhenologyString(date = new Date()) {
  try {

    const response = await fetch('./lunar_data.json');
    const translations = await response.json();

    const lunar = Lunar.fromDate(date);

    const jieQiCN = lunar.getPrevJieQi().getName();
    const houCN = lunar.getHou();
    const wuhouCN = lunar.getWuHou();


    const jieQiEN = translations.jieqi[jieQiCN] || jieQiCN;
    const rawHou = lunar.getHou();

    const exactHou = rawHou.split(' ')[1] || rawHou;
    
    const houEN = translations.hou[exactHou] || exactHou;
    const wuhouEN = translations.wuhou[wuhouCN] || wuhouCN;

    return [jieQiEN,houEN,wuhouEN] ;
  } catch (error) {
    console.error("Could not load translations:", error);
    return "Error loading data";
  }
}


getPhenologyString().then(description => datetracker.textContent = description[0]+".");
getPhenologyString().then(description => hounumber.textContent = description[1]);
getPhenologyString().then(description => wuhou.textContent = description[2]);
