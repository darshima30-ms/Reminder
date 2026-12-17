const API = "http://localhost:8081/api/reminders";

async function load() {
    try {
        let res = await fetch(API);
        let data = await res.json();
        document.getElementById("list").innerHTML = data.map(r => `
            <div class="card">
                <div><b>${r.title}</b><br><small>${r.time}</small><br><small>${r.description}</small></div>
                <button class="del" onclick="delReminder(${r.id})">Delete</button>
            </div>
        `).join("");
        document.getElementById("msg").innerText = "Connected ✅ Total: " + data.length;
    } catch (e) {
        document.getElementById("msg").innerText = "Backend not running! Start backend first.";
    }
}

async function addReminder() {
    let r = {
        title: document.getElementById("title").value,
        time: document.getElementById("time").value,
        description: document.getElementById("desc").value
    };
    if (!r.title) { alert("Enter title!"); return; }
    await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(r) });
    load();
}

async function delReminder(id) {
    await fetch(API + "/" + id, { method: "DELETE" });
    load();
}

load();