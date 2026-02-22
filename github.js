class Github {
    constructor() {
        this.client_id = 'Ov23liWEBp7wmjIUZtmm'
        this.client_secret = '37a50d01b90a4371888a63c8685c31c2ed1150a4'
    }

    async getUser(user) {
        const profileResponse = await fetch(`https://api.github.com/users/${user}?client_id=${this.client_id}&client_secret=${this.client_secret}`);
        const profile = await profileResponse.json();
        return {
            profile
        }   
    }
}