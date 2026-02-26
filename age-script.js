function calculateLife() {
    const dobInput = document.getElementById('dob').value;
    if (!dobInput) {
        alert("Please enter your date of birth!");
        return;
    }

    const birthDate = new Date(dobInput);
    const today = new Date();

    if (birthDate > today) {
        alert("Date of birth cannot be in the future!");
        return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();
    if (days < 0) {
        months--;
        const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += lastMonth.getDate();
    }
    if (months < 0) {
        years--;
        months += 12;
    }

    const resultElement = document.getElementById('result');
    resultElement.innerHTML = `
    <div style="margin-top:20px; padding:15px; background:rgba(0,0,0,0.2); border-radius:12px;">
        <span style="font-size:0.9rem; color:#94a3b8;">TIME ELAPSED</span><br>
        <strong style="font-size:1.4rem; color:#00f2ff;">${years}Y ${months}M ${days}D</strong>
    </div>`;
}