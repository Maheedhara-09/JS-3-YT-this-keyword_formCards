let form = document.querySelector("form");
let username = document.querySelector("#name");
let role = document.querySelector("#role");
let bio = document.querySelector("#bio");
let photo = document.querySelector("#photo");
let usersclass = document.querySelector(".users");

const userManager = {
    users: [],

    init: function () {
        // Load once
        this.users = JSON.parse(localStorage.getItem("users")) || [];
        this.renderUi();

        // Submit handler
        form.addEventListener("submit", this.submitForm.bind(this));

        // Delete (event delegation)
        usersclass.addEventListener("click", (e) => {
            if (e.target.matches("button[data-index]")) {
                const i = e.target.dataset.index;
                this.users.splice(i, 1);

                localStorage.setItem("users", JSON.stringify(this.users));
                this.renderUi();
            }
        });
    },

    submitForm: function (e) {
        e.preventDefault();
        this.addUser();
    },

    addUser: function () {
        this.users.push({
            username: username.value,
            role: role.value,
            bio: bio.value,
            photo: photo.value,
        });

        localStorage.setItem("users", JSON.stringify(this.users));
        form.reset();
        this.renderUi();
    },

    renderUi: function () {
        usersclass.innerHTML = "";

        this.users.forEach((user, index) => {
            const card = document.createElement("div");
            card.className =
                "bg-neutral-900 border border-neutral-800 rounded-2xl p-8 text-center shadow-xl hover:shadow-2xl hover:border-neutral-700 transition";

            const img = document.createElement("img");
            img.className =
                "w-24 h-24 rounded-full mx-auto object-cover mb-5 ring-2 ring-neutral-700 shadow-md";
            img.src = user.photo;
            img.alt = "User Photo";
            card.appendChild(img);

            const name = document.createElement("h2");
            name.className =
                "text-sm uppercase tracking-wider text-gray-400 mb-3";
            name.textContent = user.username;
            card.appendChild(name);

            const roleEl = document.createElement("p");
            roleEl.className = "text-purple-500 mb-2 font-medium";
            roleEl.textContent = user.role;
            card.appendChild(roleEl);

            const desc = document.createElement("p");
            desc.className =
                "text-sm text-gray-500 leading-relaxed";
            desc.textContent = user.bio;
            card.appendChild(desc);

            const delBtn = document.createElement("button");
            delBtn.textContent = "Delete";
            delBtn.dataset.index = index;
            delBtn.className =
                "mt-4 text-sm text-red-400 hover:text-red-300 border border-red-800 px-4 py-1 rounded-lg";
            card.appendChild(delBtn);

            usersclass.appendChild(card);
        });
    },
};

userManager.init();
