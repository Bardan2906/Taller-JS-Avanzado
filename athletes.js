function getAthletes() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve([
                { id: 1, user: "jUAn pErez", status: "inactivo", points: 45 },
                { id: 2, user: "mArIa gArCiA", status: "activo", points: 88 },
                { id: 3, user: "cArLoS rOdrIguEz", status: "inactivo", points: 12 },
                { id: 4, user: "lUciA fErNAnDeZ", status: "activo", points: 95 },
                { id: 5, user: "pAbLo mArTiN", status: "inactivo", points: 30 }
            ]);
        }, 1200);
    });
}

async function loadDashboard() {
    const dashboardContainer = document.getElementById("athletes-container");
    dashboardContainer.textContent = "Cargando atletas...";

    try {
        const athletesData = await getAthletes();
        dashboardContainer.innerHTML = "";

        const formattedAthletes = athletesData.map(athlete => ({
            ...athlete,
            user: athlete.user.toLowerCase(),
            level: athlete.points > 50 ? "Elite" : "Amateur"
        }));

        formattedAthletes.forEach(athlete => {
            const athleteRow = document.createElement("div");

            const infoText = document.createElement("span");
            infoText.textContent =
                `${athlete.user} | Puntos: ${athlete.points} | Nivel: ${athlete.level} | Estado: ${athlete.status}`;

            const actionButton = document.createElement("button");
            actionButton.textContent = "Activar";

            actionButton.onclick = () => {
                athlete.status = "activo";
                infoText.textContent =
                    `${athlete.user} | Puntos: ${athlete.points} | Nivel: ${athlete.level} | Estado: activo ✅`;
            };

            athleteRow.appendChild(infoText);
            athleteRow.appendChild(actionButton);
            dashboardContainer.appendChild(athleteRow);
        });

    } catch (error) {
        dashboardContainer.textContent = "Error al cargar el panel de atletas.";
    }
}

loadDashboard();