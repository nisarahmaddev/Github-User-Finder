class UI {
  constructor() {
    this.profile = document.getElementById("profile");
  }

  showProfile(user) {
    this.profile.innerHTML = `
      <div class="card shadow-sm p-4 mb-4">
        <div class="d-flex align-items-center">
          <img src="${user.avatar_url}" class="rounded-circle me-4" style="width:120px; height:120px;" alt="User Avatar">
          <div>
            <h3 class="mb-0">${user.name ? user.name : "No Name"}</h3>
            <p class="text-muted mb-1">@${user.login}</p>
            <p class="mb-1"><i class="bi bi-geo-alt"></i> ${user.location ? user.location : "Not Available"}</p>
            <p class="mb-1"><i class="bi bi-calendar3"></i> Joined ${new Date(user.created_at).toLocaleDateString()}</p>
          </div>
        </div>

        <div class="row text-center mt-4">
          <div class="col-md-3 mb-2">
            <div class="p-3 bg-light rounded shadow-sm">
              <h5>${user.public_repos}</h5>
              <p class="text-muted">Public Repos</p>
            </div>
          </div>
          <div class="col-md-3 mb-2">
            <div class="p-3 bg-light rounded shadow-sm">
              <h5>${user.public_gists}</h5>
              <p class="text-muted">Public Gists</p>
            </div>
          </div>
          <div class="col-md-3 mb-2">
            <div class="p-3 bg-light rounded shadow-sm">
              <h5>${user.followers}</h5>
              <p class="text-muted">Followers</p>
            </div>
          </div>
          <div class="col-md-3 mb-2">
            <div class="p-3 bg-light rounded shadow-sm">
              <h5>${user.following}</h5>
              <p class="text-muted">Following</p>
            </div>
          </div>
        </div>

        <div class="text-center mt-4">
          <a href="${user.html_url}" target="_blank" class="btn btn-dark">
            <i class="bi bi-github"></i> View Profile on GitHub
          </a>
        </div>
      </div>
    `;
  }
}
