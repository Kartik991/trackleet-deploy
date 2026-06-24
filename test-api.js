fetch('http://localhost:3000/api/leetcode', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    query: `query getUserProfile($username: String!) { matchedUser(username: $username) { username } }`,
    variables: { username: 'neetcode' }
  })
}).then(r => r.text()).then(console.log).catch(console.error);
