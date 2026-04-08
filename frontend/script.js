const API_BASE_URL = 'http://127.0.0.1:5000/api';

/**
 * Fetch and render data from the API
 */
async function loadData() {
    console.log('Fetching data...');
    
    // UI elements
    const clientsBody = document.getElementById('clients-body');
    const employeesBody = document.getElementById('employees-body');
    const clientsCount = document.getElementById('clients-count');
    const employeesCount = document.getElementById('employees-count');

    // Show loading state
    clientsBody.innerHTML = '<tr class="loading-row"><td colspan="4">Loading clients...</td></tr>';
    employeesBody.innerHTML = '<tr class="loading-row"><td colspan="4">Loading employees...</td></tr>';

    try {
        // Fetch Clients
        const clientsResponse = await fetch(`${API_BASE_URL}/clients`);
        const clientsData = await clientsResponse.json();
        
        // Fetch Employees
        const employeesResponse = await fetch(`${API_BASE_URL}/employees`);
        const employeesData = await employeesResponse.json();

        // Render Clients
        renderClients(clientsData, clientsBody, clientsCount);
        
        // Render Employees
        renderEmployees(employeesData, employeesBody, employeesCount);

    } catch (error) {
        console.error('Error fetching data:', error);
        const errorMsg = `<tr class="loading-row"><td colspan="4" style="color: #ef4444;">Failed to connect to API. Is the Python server running?</td></tr>`;
        clientsBody.innerHTML = errorMsg;
        employeesBody.innerHTML = errorMsg;
    }
}

/**
 * Render client rows
 */
function renderClients(data, container, countEl) {
    countEl.textContent = `${data.length} Total`;
    container.innerHTML = data.map(client => `
        <tr>
            <td><strong>${client.name}</strong></td>
            <td>${client.email}</td>
            <td><span class="status-pill status-${client.status}">${client.status}</span></td>
            <td>${client.date_joined}</td>
        </tr>
    `).join('');
}

/**
 * Render employee rows
 */
function renderEmployees(data, container, countEl) {
    countEl.textContent = `${data.length} Total`;
    container.innerHTML = data.map(emp => `
        <tr>
            <td><strong>${emp.name}</strong></td>
            <td>${emp.role}</td>
            <td>${emp.department}</td>
            <td><span style="color: #22c55e; font-weight: 600;">${emp.salary}</span></td>
        </tr>
    `).join('');
}

// Event Listeners
document.getElementById('refresh-btn').addEventListener('click', loadData);

// Initial Load
document.addEventListener('DOMContentLoaded', loadData);
