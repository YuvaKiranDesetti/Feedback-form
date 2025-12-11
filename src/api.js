

let db = [
  { id: 1, name: "Alice", email: "alice@test.com", rating: 5, comments: "Loved it!" },
  { id: 2, name: "Bob", email: "bob@test.com", rating: 3, comments: "It was okay." },
];

const SERVER_URLS = ['http://localhost:4000/feedback', 'http://localhost:4001/feedback'];

async function tryPostToServers(payload) {
  for (const url of SERVER_URLS) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) return await res.json();
    } catch (err) {
      
    }
  }
  return null;
}

export const mockApi = {
  
  get: async () => {
   
    try {
      const res = await fetch(SERVER_URL);
      if (res.ok) {
        const json = await res.json();
        return Array.isArray(json) ? json : [];
      }
    } catch (err) {
     
    }

    try {
      const res = await fetch('/db.json');
      if (res.ok) {
        const json = await res.json();
        return json.feedback || [];
      }
    } catch (err) {
      
    }

  
    return Promise.resolve([...db]);
  },

  
  post: async (data) => {
  
    const payload = { ...data, createdAt: data.createdAt || new Date().toISOString() };

 
    const remote = await tryPostToServers(payload);
    if (remote) return remote;

  
    return new Promise((resolve) => {
      setTimeout(() => {
        const newEntry = { ...payload, id: Date.now() };
        db = [newEntry, ...db];
        resolve(newEntry);
      }, 500);
    });
  }
};