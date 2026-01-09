const menu = [
    {id:1, nom:"sombe", prix:1500},
    {id:2, nom:"riz", prix:200}
];
function afficherMenu(menu){
    console.log ("Menu du restaurant")
    
    for(let i=0; i<menu.length;i++)
        console.log(
    menu[i].id + ".",
    menu[i].nom + "-",
    menu[i].prix + "CDF"),
        console.log("faites votre choix     " )
    }
    afficherMenu(menu)
