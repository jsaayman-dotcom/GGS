// =============================
// GAFF League Table
// =============================

const players = [

    {
        position: 1,
        name: "Anrich",
        played: 1,
        wins: 1,
        losses: 0,
        points: 50
    },

    {
        position: 2,
        name: "Chad",
        played: 2,
        wins: 1,
        losses: 1,
        points: 50
    },

    {
        position: 3,
        name: "Langes",
        played: 2,
        wins: 1,
        losses: 0,
        points: 45
    }

    // We'll add the remaining players here.

];

const tableBody = document.querySelector("#leagueTable tbody");

function loadTable(data){

    if(!tableBody) return;

    tableBody.innerHTML = "";

    data.forEach((player,index)=>{

        let row = document.createElement("tr");

        if(index===0){
            row.classList.add("gold");
        }

        if(index===1){
            row.classList.add("silver");
        }

        if(index===2){
            row.classList.add("bronze");
        }

        row.innerHTML = `

            <td>${player.position}</td>
            <td>${player.name}</td>
            <td>${player.played}</td>
            <td>${player.wins}</td>
            <td>${player.losses}</td>
            <td>${player.points}</td>

        `;

        tableBody.appendChild(row);

    });

}

loadTable(players);

// =============================
// Search
// =============================

const searchInput = document.getElementById("searchInput");

if(searchInput){

    searchInput.addEventListener("keyup", function(){

        const search = this.value.toLowerCase();

        const filtered = players.filter(player =>

            player.name.toLowerCase().includes(search)

        );

        loadTable(filtered);

    });

}
