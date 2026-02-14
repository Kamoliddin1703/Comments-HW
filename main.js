const URL = "https://jsonplaceholder.typicode.com/comments";
const listEl = document.getElementById("list");

async function loadComments() {
  try {
    const response = await fetch(URL);
    const data = await response.json();

    listEl.innerHTML = "";

    data.forEach(item => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <h3><span class="label">Name:</span>${item.name}</h3>

        <p>
          <span class="label">Email:</span>
          <a href="mailto:${item.email}">${item.email}</a>
        </p>

        <p class="comment">
          <span class="label">Comment:</span>
          ${item.body}
        </p>
      `;

      listEl.append(card);
    });

  } catch (error) {
    console.log(error);
    listEl.innerHTML = `<p>Ошибка загрузки данных</p>`;
  }
}

loadComments();