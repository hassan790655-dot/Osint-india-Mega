function lookupInfo() {
  const number = document.getElementById("phoneInput").value;
  const resultBox = document.getElementById("resultBox");

  if (!number.startsWith("+91")) {
    resultBox.innerText = "❌ Only Indian numbers are supported. Please start with +91.";
    return;
  }

  const apiKey = "f862131fb55cd00cc02446a2143d1bcb";
  const url = `https://apilayer.net/api/validate?access_key=${apiKey}&number=${number}`;

  resultBox.innerHTML = "⏳ Fetching details...";

  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      if (data.valid) {
        resultBox.innerHTML = `
          <strong>✅ Number:</strong> ${data.international_format}<br>
          <strong>🌐 Country:</strong> ${data.country_name} (${data.country_code})<br>
          <strong>📍 Location:</strong> ${data.location}<br>
          <strong>📞 Carrier:</strong> ${data.carrier}<br>
          <strong>🧾 Line Type:</strong> ${data.line_type}<br>
          <strong>✔️ Valid:</strong> Yes
        `;
      } else {
        resultBox.innerHTML = "❌ Invalid or unsupported number.";
      }
    })
    .catch((err) => {
      console.error(err);
      resultBox.innerHTML = "❌ Error fetching data. Please try again.";
    });
}