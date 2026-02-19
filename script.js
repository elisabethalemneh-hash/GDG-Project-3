function startTest() {
    let score = 0;

    // Question 1: Sleep
    let sleepHours = Number(prompt("How many hours do you sleep per day?"));
    if (sleepHours >= 4) {
        score += 1;
    }

    // Question 2: Music
    let likesMusic = prompt("Do you enjoy music? (yes / no)").toLowerCase();
    if (likesMusic === "yes") {
        score += 1;
    }

    // Question 3: Gets tired
    let getsTired = prompt("Do you get tired? (yes / no)").toLowerCase();
    if (getsTired === "yes") {
        score += 1;
    }

    // Final decision
    if (score >= 3) {
        alert("You are human!");
    } else if (score >= 1) {
        alert("Half human, half robot!");
    } else {
        alert("Robot detected!");
    }
}
