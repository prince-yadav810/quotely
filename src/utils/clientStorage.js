// Client storage utility with JSONBin.io cloud sync
const JSONBIN_API_URL = 'https://api.jsonbin.io/v3/b';
const MASTER_KEY = import.meta.env.VITE_JSONBIN_MASTER_KEY;

// Bin ID storage key
const BIN_ID_KEY = 'quotation_app_bin_id';
const LOCAL_CLIENTS_KEY = 'quotation_app_clients';

// Get or create bin ID
async function getOrCreateBinId() {
    let binId = localStorage.getItem(BIN_ID_KEY);

    if (binId) {
        return binId;
    }

    // Create a new bin
    try {
        const response = await fetch(JSONBIN_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Master-Key': MASTER_KEY,
                'X-Bin-Name': 'quotation-clients',
                'X-Bin-Private': 'true'
            },
            body: JSON.stringify({ clients: [] })
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            console.error('JSONBin create error:', response.status, errorData);
            return null;
        }

        const data = await response.json();
        binId = data.metadata.id;
        localStorage.setItem(BIN_ID_KEY, binId);
        console.log('Created new JSONBin:', binId);
        return binId;
    } catch (error) {
        console.error('Error creating bin:', error);
        return null;
    }
}

// Get clients from localStorage (fallback)
function getLocalClients() {
    try {
        const data = localStorage.getItem(LOCAL_CLIENTS_KEY);
        return data ? JSON.parse(data) : [];
    } catch {
        return [];
    }
}

// Save clients to localStorage
function saveLocalClients(clients) {
    try {
        localStorage.setItem(LOCAL_CLIENTS_KEY, JSON.stringify(clients));
        return true;
    } catch {
        return false;
    }
}

// Fetch all clients
export async function fetchClients() {
    try {
        const binId = await getOrCreateBinId();

        if (!binId) {
            console.log('No bin ID, using localStorage');
            return getLocalClients();
        }

        const response = await fetch(`${JSONBIN_API_URL}/${binId}/latest`, {
            method: 'GET',
            headers: {
                'X-Master-Key': MASTER_KEY
            }
        });

        if (!response.ok) {
            console.warn('JSONBin fetch failed, using localStorage');
            return getLocalClients();
        }

        const data = await response.json();
        const clients = data.record.clients || [];

        // Sync to localStorage as backup
        saveLocalClients(clients);

        return clients;
    } catch (error) {
        console.error('Error fetching clients:', error);
        return getLocalClients();
    }
}

// Save all clients
export async function saveClients(clients) {
    // Always save to localStorage first
    saveLocalClients(clients);

    try {
        const binId = await getOrCreateBinId();

        if (binId) {
            const response = await fetch(`${JSONBIN_API_URL}/${binId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Master-Key': MASTER_KEY
                },
                body: JSON.stringify({ clients })
            });

            if (response.ok) {
                console.log('Clients synced to cloud');
            } else {
                console.warn('Cloud sync failed:', response.status);
            }
        }
    } catch (error) {
        console.warn('Error syncing to cloud:', error);
    }

    return true;
}

// Add a new client
export async function addClient(client) {
    const clients = await fetchClients();
    const newClient = {
        ...client,
        id: Date.now().toString()
    };
    clients.push(newClient);
    await saveClients(clients);
    return newClient;
}

// Update an existing client
export async function updateClient(id, updatedClient) {
    const clients = await fetchClients();
    const index = clients.findIndex(c => c.id === id);

    if (index === -1) {
        return false;
    }

    clients[index] = { ...clients[index], ...updatedClient };
    await saveClients(clients);
    return true;
}

// Delete a client
export async function deleteClient(id) {
    const clients = await fetchClients();
    const filteredClients = clients.filter(c => c.id !== id);
    await saveClients(filteredClients);
    return true;
}
