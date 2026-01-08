async function testApi() {
    try {
        console.log('Fetching users from API...');
        const response = await fetch('http://localhost:5000/api/users');
        const users = await response.json();

        console.log(`Total users: ${users.length}`);

        const user = users.find(u => u.email && u.email.includes('robust'));

        if (user) {
            console.log(`User: ${user.name}`);
            console.log(`Regularity from API: ${user.regularity}`);
        } else {
            const activeUser = users.find(u => u.regularity > 0);
            if (activeUser) {
                console.log(`Found active user: ${activeUser.name}, Regularity: ${activeUser.regularity}`);
            } else {
                console.log('No user found with regularity > 0, and "Robust Test" not found.');
                if (users.length > 0) {
                    console.log('Sample user regularity:', users[0].regularity);
                }
            }
        }
    } catch (error) {
        console.error('Error fetching API:', error.message);
    }
}

testApi();
