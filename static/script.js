let threatScore = 0;

// Password Generator
function generatePassword(){

    let chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*";

    let password = "";

    for(let i = 0; i < 12; i++){

        password += chars.charAt(

            Math.floor(Math.random() * chars.length)
        );
    }

    return password;
}

// Password Checker
function checkPassword() {

    let password =
    document.getElementById("password").value;

    let result =
    document.getElementById("passwordResult");

    let suggestions =
    document.getElementById("passwordSuggestions");

    let score = 0;

    if(password.length >= 8){
        score++;
    }

    if(/[A-Z]/.test(password)){
        score++;
    }

    if(/[0-9]/.test(password)){
        score++;
    }

    if(/[^A-Za-z0-9]/.test(password)){
        score++;
    }

    // Weak Password
    if(score <= 1){

        result.innerHTML =
        "❌ Weak Password";

        result.style.color = "red";

        suggestions.innerHTML =

        `
        <strong>Suggestions:</strong>

        <br>• Use at least 8 characters

        <br>• Add uppercase letters

        <br>• Add numbers

        <br>• Add special symbols

        <br><br>

        <strong>Suggested Password:</strong>

        <br>${generatePassword()}
        `;
    }

    // Medium Password
    else if(score <= 3){

        result.innerHTML =
        "⚠ Medium Password";

        result.style.color = "orange";

        suggestions.innerHTML =

        `
        <strong>Suggestions:</strong>

        <br>• Increase password length

        <br>• Add more special characters

        <br><br>

        <strong>Suggested Password:</strong>

        <br>${generatePassword()}
        `;
    }

    // Strong Password
    else{

        result.innerHTML =
        "✅ Strong Password";

        result.style.color = "lightgreen";

        suggestions.innerHTML =

        `
        <strong>Excellent password strength.</strong>

        <br><br>

        <strong>Suggested Alternative:</strong>

        <br>${generatePassword()}
        `;
    }
}

// Security Tips
function showTip() {

    let tips = [

        {
            icon:"🔐",
            title:"Strong Passwords",
            text:"Use passwords with uppercase letters, numbers, and symbols to improve account security."
        },

        {
            icon:"📱",
            title:"Two-Factor Authentication",
            text:"Enable 2FA on important accounts to add an extra layer of protection."
        },

        {
            icon:"⚠",
            title:"Avoid Suspicious Links",
            text:"Never click unknown email links or suspicious popups requesting credentials."
        },

        {
            icon:"💻",
            title:"Software Updates",
            text:"Keep operating systems and applications updated to patch vulnerabilities."
        },

        {
            icon:"🌐",
            title:"Public WiFi Safety",
            text:"Avoid using public WiFi networks for banking or sensitive transactions."
        }
    ];

    let randomTip =
    tips[Math.floor(Math.random() * tips.length)];

    document.getElementById("tipResult").innerHTML =

    `
    <div class="tip-card">

        <h3>

            ${randomTip.icon}
            ${randomTip.title}

        </h3>

        <p>

            ${randomTip.text}

        </p>

    </div>
    `;
}

// Live Clock
function updateTime(){

    let now = new Date();

    document.getElementById("time").innerHTML =
    now.toLocaleTimeString();
}

setInterval(updateTime,1000);

updateTime();

// Timestamp
function getTimeStamp(){

    let now = new Date();

    return now.toLocaleTimeString();
}

// URL Checker
function checkURL() {

    let url =
    document.getElementById("url").value;

    let result =
    document.getElementById("urlResult");

    let suspiciousWords = [

        "login",
        "verify",
        "bank",
        "secure",
        "update",
        "free",
        "bonus",
        "gift"
    ];

    let trustedDomains = [

        "google.com",
        "microsoft.com",
        "amazon.com",
        "github.com",
        "openai.com",
        "netflix.com"
    ];

    let isPhishing = false;

    for(let word of suspiciousWords){

        if(url.toLowerCase().includes(word)){

            isPhishing = true;
        }
    }

    if(

        url.includes("@") ||

        url.includes("-") ||

        url.includes(".xyz") ||

        url.includes(".tk")

    ){

        isPhishing = true;
    }

    let trusted = false;

    for(let domain of trustedDomains){

        if(url.includes(domain)){

            trusted = true;
        }
    }

    if(isPhishing && !trusted){

        result.innerHTML =
        "⚠ Possible Phishing Website Detected.";

        result.style.color = "red";

        dashboardData.suspicious++;

        threatScore++;

        // Dynamic Threat Levels
        if(threatScore >= 3){

            document.getElementById("threatLevel").innerHTML =
            "Threat Level: HIGH";

            document.getElementById("threatLevel").style.color =
            "red";
        }

        else{

            document.getElementById("threatLevel").innerHTML =
            "Threat Level: MEDIUM";

            document.getElementById("threatLevel").style.color =
            "orange";
        }

        document.getElementById("scanLogs").innerHTML +=

        `
        <div class="log-entry">

            [${getTimeStamp()}]

            <br>

            ⚠ Suspicious URL Detected:
            ${url}

        </div>
        `;

        updateChart();
    }

    else{

        result.innerHTML =
        "✅ URL Appears Safe.";

        result.style.color = "lightgreen";

        dashboardData.safe++;

        if(threatScore > 0){

            threatScore--;
        }

        if(threatScore === 0){

            document.getElementById("threatLevel").innerHTML =
            "Threat Level: LOW";

            document.getElementById("threatLevel").style.color =
            "#22c55e";
        }

        document.getElementById("scanLogs").innerHTML +=

        `
        <div class="log-entry">

            [${getTimeStamp()}]

            <br>

            ✅ Safe URL Checked:
            ${url}

        </div>
        `;

        updateChart();
    }
}

// Threat Intelligence Lookup
async function trackIP(){

    let input =
    document.getElementById("ipInput").value.trim();

    input = input.replace("https://", "");
    input = input.replace("http://", "");
    input = input.replace("www.", "");

    input = input.split("/")[0];

    let query = input;

    if(isNaN(input[0])){

        try{

            let dnsResponse =
            await fetch(`https://dns.google/resolve?name=${input}`);

            let dnsData =
            await dnsResponse.json();

            if(!dnsData.Answer){

                document.getElementById("ipResult").innerHTML =
                "⚠ Domain not found.";

                return;
            }

            query =
            dnsData.Answer[0].data;
        }

        catch{

            document.getElementById("ipResult").innerHTML =
            "⚠ Unable to resolve domain.";

            return;
        }
    }

    try{

        let response =
        await fetch(`https://ipapi.co/${query}/json/`);

        let data =
        await response.json();

        document.getElementById("ipResult").innerHTML =

        `
        <strong>Domain/IP:</strong> ${input} <br>

        <strong>Resolved IP:</strong> ${query} <br>

        <strong>Country:</strong> ${data.country_name} <br>

        <strong>City:</strong> ${data.city} <br>

        <strong>Region:</strong> ${data.region} <br>

        <strong>Timezone:</strong> ${data.timezone}
        `;

        dashboardData.investigations++;

        document.getElementById("scanLogs").innerHTML +=

        `
        <div class="log-entry">

            [${getTimeStamp()}]

            <br>

            🌐 Threat Intelligence Lookup:
            ${input}

        </div>
        `;

        updateChart();
    }

    catch{

        document.getElementById("ipResult").innerHTML =
        "⚠ Unable to fetch IP details.";
    }
}

// Loader
window.addEventListener("load", function(){

    let loader =
    document.getElementById("loader");

    if(loader){

        loader.style.display = "none";
    }
});