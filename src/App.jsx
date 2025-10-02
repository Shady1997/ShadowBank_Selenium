import { useState } from 'react';
import { User, CreditCard, ArrowLeftRight, PlusCircle, RefreshCw, Trash2, Search, Lock, LogOut } from 'lucide-react';

const API_BASE_URL = 'http://localhost:8083/api';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // User Form State
  const [userForm, setUserForm] = useState({
    username: '',
    email: '',
    password: '',
    fullName: '',
    phoneNumber: ''
  });

  // Account Form State
  const [accountForm, setAccountForm] = useState({
    accountNumber: '',
    accountType: 'SAVINGS',
    balance: 0,
    userId: '',
    creditLimit: 0
  });

  // Transaction Form State
  const [transactionForm, setTransactionForm] = useState({
    transactionReference: '',
    fromAccountId: '',
    toAccountId: '',
    transactionType: 'DEPOSIT',
    amount: 0,
    description: '',
    fee: 0
  });

  // Search States
  const [searchUsername, setSearchUsername] = useState('');
  const [searchAccountNumber, setSearchAccountNumber] = useState('');
  const [searchReference, setSearchReference] = useState('');
  const [searchUserId, setSearchUserId] = useState('');
  const [searchAccountId, setSearchAccountId] = useState('');

  // Login Handler
  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError('');
    
    if (loginForm.username === 'shady1997' && loginForm.password === 'shady1997') {
      setIsAuthenticated(true);
      setLoginForm({ username: '', password: '' });
    } else {
      setLoginError('Invalid username or password');
    }
  };

  // Logout Handler
  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsers([]);
    setAccounts([]);
    setTransactions([]);
  };

  // API Calls
  const handleApiCall = async (apiCall) => {
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await apiCall();
      setSuccess('Operation completed successfully!');
    } catch (err) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  // User Operations
  const createUser = async () => {
    await handleApiCall(async () => {
      const response = await fetch(`${API_BASE_URL}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userForm)
      });
      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(errorData || 'Failed to create user');
      }
      const data = await response.json();
      setUsers([...users, data]);
      setUserForm({ username: '', email: '', password: '', fullName: '', phoneNumber: '' });
    });
  };

  const getAllUsers = async () => {
    await handleApiCall(async () => {
      const response = await fetch(`${API_BASE_URL}/users`);
      if (!response.ok) throw new Error('Failed to fetch users');
      const data = await response.json();
      setUsers(data);
    });
  };

  const getUserByUsername = async () => {
    await handleApiCall(async () => {
      const response = await fetch(`${API_BASE_URL}/users/username/${searchUsername}`);
      if (!response.ok) throw new Error('User not found');
      const data = await response.json();
      setUsers([data]);
    });
  };

  const deleteUser = async (id) => {
    await handleApiCall(async () => {
      const response = await fetch(`${API_BASE_URL}/users/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Failed to delete user');
      setUsers(users.filter(u => u.id !== id));
    });
  };

  // Account Operations
  const createAccount = async () => {
    await handleApiCall(async () => {
      const payload = {
        accountNumber: accountForm.accountNumber,
        accountType: accountForm.accountType,
        balance: parseFloat(accountForm.balance),
        userId: parseInt(accountForm.userId),
        creditLimit: parseFloat(accountForm.creditLimit)
      };
      
      const response = await fetch(`${API_BASE_URL}/accounts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(errorData || 'Failed to create account');
      }
      const data = await response.json();
      setAccounts([...accounts, data]);
      setAccountForm({ accountNumber: '', accountType: 'SAVINGS', balance: 0, userId: '', creditLimit: 0 });
    });
  };

  const getAllAccounts = async () => {
    await handleApiCall(async () => {
      const response = await fetch(`${API_BASE_URL}/accounts`);
      if (!response.ok) throw new Error('Failed to fetch accounts');
      const data = await response.json();
      setAccounts(data);
    });
  };

  const getAccountsByUserId = async () => {
    await handleApiCall(async () => {
      const response = await fetch(`${API_BASE_URL}/accounts/user/${searchUserId}`);
      if (!response.ok) throw new Error('Accounts not found');
      const data = await response.json();
      setAccounts(data);
    });
  };

  const getAccountByNumber = async () => {
    await handleApiCall(async () => {
      const response = await fetch(`${API_BASE_URL}/accounts/number/${searchAccountNumber}`);
      if (!response.ok) throw new Error('Account not found');
      const data = await response.json();
      setAccounts([data]);
    });
  };

  const deleteAccount = async (id) => {
    await handleApiCall(async () => {
      const response = await fetch(`${API_BASE_URL}/accounts/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Failed to delete account');
      setAccounts(accounts.filter(a => a.id !== id));
    });
  };

  // Transaction Operations
  const createTransaction = async () => {
    await handleApiCall(async () => {
      const payload = {
        transactionReference: transactionForm.transactionReference,
        fromAccountId: parseInt(transactionForm.fromAccountId),
        toAccountId: transactionForm.toAccountId ? parseInt(transactionForm.toAccountId) : null,
        transactionType: transactionForm.transactionType,
        amount: parseFloat(transactionForm.amount),
        description: transactionForm.description,
        fee: parseFloat(transactionForm.fee)
      };

      const response = await fetch(`${API_BASE_URL}/transactions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(errorData || 'Failed to create transaction');
      }
      const data = await response.json();
      setTransactions([...transactions, data]);
      setTransactionForm({ 
        transactionReference: '', 
        fromAccountId: '', 
        toAccountId: '', 
        transactionType: 'DEPOSIT', 
        amount: 0, 
        description: '', 
        fee: 0 
      });
    });
  };

  const getAllTransactions = async () => {
    await handleApiCall(async () => {
      const response = await fetch(`${API_BASE_URL}/transactions`);
      if (!response.ok) throw new Error('Failed to fetch transactions');
      const data = await response.json();
      setTransactions(data);
    });
  };

  const getTransactionsByAccountId = async () => {
    await handleApiCall(async () => {
      const response = await fetch(`${API_BASE_URL}/transactions/account/${searchAccountId}`);
      if (!response.ok) throw new Error('Transactions not found');
      const data = await response.json();
      setTransactions(data);
    });
  };

  const getTransactionByReference = async () => {
    await handleApiCall(async () => {
      const response = await fetch(`${API_BASE_URL}/transactions/reference/${searchReference}`);
      if (!response.ok) throw new Error('Transaction not found');
      const data = await response.json();
      setTransactions([data]);
    });
  };

  // Login Page
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-full mb-4">
              <Lock size={32} className="text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Mobile Banking</h1>
            <p className="text-gray-600">Sign in to access your dashboard</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {loginError && (
              <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded">
                {loginError}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Username
              </label>
              <input
                type="text"
                value={loginForm.username}
                onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Enter your username"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Enter your password"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition font-semibold"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-600">
            <p>Demo Credentials:</p>
            <p className="font-mono text-xs mt-1">Username: shady1997</p>
            <p className="font-mono text-xs">Password: shady1997</p>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard (after login)
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto p-6">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-indigo-900 mb-2">Mobile Banking Dashboard</h1>
            <p className="text-gray-600">Manage users, accounts, and transactions</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>

        {/* Notifications */}
        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4 rounded">
            {error}
          </div>
        )}
        {success && (
          <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-4 rounded">
            {success}
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-lg mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('users')}
              className={`flex items-center gap-2 px-6 py-4 font-semibold transition ${
                activeTab === 'users'
                  ? 'border-b-2 border-indigo-600 text-indigo-600'
                  : 'text-gray-600 hover:text-indigo-600'
              }`}
            >
              <User size={20} />
              Users
            </button>
            <button
              onClick={() => setActiveTab('accounts')}
              className={`flex items-center gap-2 px-6 py-4 font-semibold transition ${
                activeTab === 'accounts'
                  ? 'border-b-2 border-indigo-600 text-indigo-600'
                  : 'text-gray-600 hover:text-indigo-600'
              }`}
            >
              <CreditCard size={20} />
              Accounts
            </button>
            <button
              onClick={() => setActiveTab('transactions')}
              className={`flex items-center gap-2 px-6 py-4 font-semibold transition ${
                activeTab === 'transactions'
                  ? 'border-b-2 border-indigo-600 text-indigo-600'
                  : 'text-gray-600 hover:text-indigo-600'
              }`}
            >
              <ArrowLeftRight size={20} />
              Transactions
            </button>
          </div>

          <div className="p-6">
            {/* Users Tab */}
            {activeTab === 'users' && (
              <div>
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  {/* Create User Form */}
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <PlusCircle size={20} />
                      Create User
                    </h3>
                    <div className="space-y-3">
                      <input
                        type="text"
                        placeholder="Username (min 3 characters)"
                        value={userForm.username}
                        onChange={(e) => setUserForm({...userForm, username: e.target.value})}
                        className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
                      />
                      <input
                        type="email"
                        placeholder="Email"
                        value={userForm.email}
                        onChange={(e) => setUserForm({...userForm, email: e.target.value})}
                        className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
                      />
                      <input
                        type="password"
                        placeholder="Password (min 8 characters)"
                        value={userForm.password}
                        onChange={(e) => setUserForm({...userForm, password: e.target.value})}
                        className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
                      />
                      <input
                        type="text"
                        placeholder="Full Name"
                        value={userForm.fullName}
                        onChange={(e) => setUserForm({...userForm, fullName: e.target.value})}
                        className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
                      />
                      <input
                        type="tel"
                        placeholder="Phone Number (e.g., +201234567890)"
                        value={userForm.phoneNumber}
                        onChange={(e) => setUserForm({...userForm, phoneNumber: e.target.value})}
                        className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
                      />
                      <button
                        onClick={createUser}
                        disabled={loading}
                        className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 disabled:bg-gray-400"
                      >
                        Create User
                      </button>
                    </div>
                  </div>

                  {/* Search Users */}
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <Search size={20} />
                      Search Users
                    </h3>
                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Search by username"
                          value={searchUsername}
                          onChange={(e) => setSearchUsername(e.target.value)}
                          className="flex-1 p-2 border rounded focus:ring-2 focus:ring-indigo-500"
                        />
                        <button
                          onClick={getUserByUsername}
                          disabled={loading}
                          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
                        >
                          Search
                        </button>
                      </div>
                      <button
                        onClick={getAllUsers}
                        disabled={loading}
                        className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 flex items-center justify-center gap-2"
                      >
                        <RefreshCw size={16} />
                        Load All Users
                      </button>
                    </div>
                  </div>
                </div>

                {/* Users List */}
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-bold mb-4">Users List ({users.length})</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-indigo-100">
                        <tr>
                          <th className="p-3 text-left">ID</th>
                          <th className="p-3 text-left">Username</th>
                          <th className="p-3 text-left">Email</th>
                          <th className="p-3 text-left">Full Name</th>
                          <th className="p-3 text-left">Phone</th>
                          <th className="p-3 text-left">Created At</th>
                          <th className="p-3 text-left">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((user) => (
                          <tr key={user.id} className="border-b hover:bg-white">
                            <td className="p-3">{user.id}</td>
                            <td className="p-3">{user.username}</td>
                            <td className="p-3">{user.email}</td>
                            <td className="p-3">{user.fullName}</td>
                            <td className="p-3">{user.phoneNumber}</td>
                            <td className="p-3">{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</td>
                            <td className="p-3">
                              <button
                                onClick={() => deleteUser(user.id)}
                                className="text-red-600 hover:text-red-800"
                              >
                                <Trash2 size={18} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {users.length === 0 && (
                      <p className="text-center text-gray-500 py-4">No users found</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Accounts Tab */}
            {activeTab === 'accounts' && (
              <div>
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  {/* Create Account Form */}
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <PlusCircle size={20} />
                      Create Account
                    </h3>
                    <div className="space-y-3">
                      <input
                        type="text"
                        placeholder="Account Number"
                        value={accountForm.accountNumber}
                        onChange={(e) => setAccountForm({...accountForm, accountNumber: e.target.value})}
                        className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
                      />
                      <select
                        value={accountForm.accountType}
                        onChange={(e) => setAccountForm({...accountForm, accountType: e.target.value})}
                        className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
                      >
                        <option value="SAVINGS">Savings</option>
                        <option value="CHECKING">Checking</option>
                        <option value="CREDIT">Credit</option>
                      </select>
                      <input
                        type="number"
                        step="0.01"
                        placeholder="Initial Balance"
                        value={accountForm.balance}
                        onChange={(e) => setAccountForm({...accountForm, balance: e.target.value})}
                        className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
                      />
                      <input
                        type="number"
                        step="0.01"
                        placeholder="Credit Limit (optional)"
                        value={accountForm.creditLimit}
                        onChange={(e) => setAccountForm({...accountForm, creditLimit: e.target.value})}
                        className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
                      />
                      <input
                        type="text"
                        placeholder="User ID"
                        value={accountForm.userId}
                        onChange={(e) => setAccountForm({...accountForm, userId: e.target.value})}
                        className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
                      />
                      <button
                        onClick={createAccount}
                        disabled={loading}
                        className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 disabled:bg-gray-400"
                      >
                        Create Account
                      </button>
                    </div>
                  </div>

                  {/* Search Accounts */}
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <Search size={20} />
                      Search Accounts
                    </h3>
                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Account Number"
                          value={searchAccountNumber}
                          onChange={(e) => setSearchAccountNumber(e.target.value)}
                          className="flex-1 p-2 border rounded focus:ring-2 focus:ring-indigo-500"
                        />
                        <button
                          onClick={getAccountByNumber}
                          disabled={loading}
                          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
                        >
                          Search
                        </button>
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="User ID"
                          value={searchUserId}
                          onChange={(e) => setSearchUserId(e.target.value)}
                          className="flex-1 p-2 border rounded focus:ring-2 focus:ring-indigo-500"
                        />
                        <button
                          onClick={getAccountsByUserId}
                          disabled={loading}
                          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
                        >
                          Search
                        </button>
                      </div>
                      <button
                        onClick={getAllAccounts}
                        disabled={loading}
                        className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 flex items-center justify-center gap-2"
                      >
                        <RefreshCw size={16} />
                        Load All Accounts
                      </button>
                    </div>
                  </div>
                </div>

                {/* Accounts List */}
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-bold mb-4">Accounts List ({accounts.length})</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-indigo-100">
                        <tr>
                          <th className="p-3 text-left">ID</th>
                          <th className="p-3 text-left">Account Number</th>
                          <th className="p-3 text-left">Type</th>
                          <th className="p-3 text-left">Balance</th>
                          <th className="p-3 text-left">Credit Limit</th>
                          <th className="p-3 text-left">Status</th>
                          <th className="p-3 text-left">User</th>
                          <th className="p-3 text-left">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {accounts.map((account) => (
                          <tr key={account.id} className="border-b hover:bg-white">
                            <td className="p-3">{account.id}</td>
                            <td className="p-3">{account.accountNumber}</td>
                            <td className="p-3">
                              <span className="px-2 py-1 rounded text-xs bg-blue-100 text-blue-800">
                                {account.accountType}
                              </span>
                            </td>
                            <td className="p-3">${account.balance?.toFixed(2)}</td>
                            <td className="p-3">${account.creditLimit?.toFixed(2)}</td>
                            <td className="p-3">
                              <span className={`px-2 py-1 rounded text-xs ${
                                account.status === 'ACTIVE' ? 'bg-green-200 text-green-800' :
                                account.status === 'FROZEN' ? 'bg-yellow-200 text-yellow-800' :
                                'bg-gray-200 text-gray-800'
                              }`}>
                                {account.status}
                              </span>
                            </td>
                            <td className="p-3">{account.user?.username || 'N/A'}</td>
                            <td className="p-3">
                              <button
                                onClick={() => deleteAccount(account.id)}
                                className="text-red-600 hover:text-red-800"
                              >
                                <Trash2 size={18} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {accounts.length === 0 && (
                      <p className="text-center text-gray-500 py-4">No accounts found</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Transactions Tab */}
            {activeTab === 'transactions' && (
              <div>
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  {/* Create Transaction Form */}
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <PlusCircle size={20} />
                      Create Transaction
                    </h3>
                    <div className="space-y-3">
                      <input
                        type="text"
                        placeholder="Transaction Reference (unique)"
                        value={transactionForm.transactionReference}
                        onChange={(e) => setTransactionForm({...transactionForm, transactionReference: e.target.value})}
                        className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
                      />
                      <input
                        type="text"
                        placeholder="From Account ID"
                        value={transactionForm.fromAccountId}
                        onChange={(e) => setTransactionForm({...transactionForm, fromAccountId: e.target.value})}
                        className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
                      />
                      <input
                        type="text"
                        placeholder="To Account ID (optional for DEPOSIT/WITHDRAWAL)"
                        value={transactionForm.toAccountId}
                        onChange={(e) => setTransactionForm({...transactionForm, toAccountId: e.target.value})}
                        className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
                      />
                      <select
                        value={transactionForm.transactionType}
                        onChange={(e) => setTransactionForm({...transactionForm, transactionType: e.target.value})}
                        className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
                      >
                        <option value="DEPOSIT">Deposit</option>
                        <option value="WITHDRAWAL">Withdrawal</option>
                        <option value="TRANSFER">Transfer</option>
                        <option value="PAYMENT">Payment</option>
                      </select>
                      <input
                        type="number"
                        step="0.01"
                        placeholder="Amount"
                        value={transactionForm.amount}
                        onChange={(e) => setTransactionForm({...transactionForm, amount: e.target.value})}
                        className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
                      />
                      <input
                        type="number"
                        step="0.01"
                        placeholder="Fee (optional)"
                        value={transactionForm.fee}
                        onChange={(e) => setTransactionForm({...transactionForm, fee: e.target.value})}
                        className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
                      />
                      <input
                        type="text"
                        placeholder="Description"
                        value={transactionForm.description}
                        onChange={(e) => setTransactionForm({...transactionForm, description: e.target.value})}
                        className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
                      />
                      <button
                        onClick={createTransaction}
                        disabled={loading}
                        className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 disabled:bg-gray-400"
                      >
                        Create Transaction
                      </button>
                    </div>
                  </div>

                  {/* Search Transactions */}
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <Search size={20} />
                      Search Transactions
                    </h3>
                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Reference Number"
                          value={searchReference}
                          onChange={(e) => setSearchReference(e.target.value)}
                          className="flex-1 p-2 border rounded focus:ring-2 focus:ring-indigo-500"
                        />
                        <button
                          onClick={getTransactionByReference}
                          disabled={loading}
                          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
                        >
                          Search
                        </button>
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Account ID"
                          value={searchAccountId}
                          onChange={(e) => setSearchAccountId(e.target.value)}
                          className="flex-1 p-2 border rounded focus:ring-2 focus:ring-indigo-500"
                        />
                        <button
                          onClick={getTransactionsByAccountId}
                          disabled={loading}
                          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
                        >
                          Search
                        </button>
                      </div>
                      <button
                        onClick={getAllTransactions}
                        disabled={loading}
                        className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 flex items-center justify-center gap-2"
                      >
                        <RefreshCw size={16} />
                        Load All Transactions
                      </button>
                    </div>
                  </div>
                </div>

                {/* Transactions List */}
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-bold mb-4">Transactions List ({transactions.length})</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-indigo-100">
                        <tr>
                          <th className="p-3 text-left">ID</th>
                          <th className="p-3 text-left">Reference</th>
                          <th className="p-3 text-left">Type</th>
                          <th className="p-3 text-left">From Account</th>
                          <th className="p-3 text-left">To Account</th>
                          <th className="p-3 text-left">Amount</th>
                          <th className="p-3 text-left">Fee</th>
                          <th className="p-3 text-left">Status</th>
                          <th className="p-3 text-left">Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        {transactions.map((transaction) => (
                          <tr key={transaction.id} className="border-b hover:bg-white">
                            <td className="p-3">{transaction.id}</td>
                            <td className="p-3">{transaction.transactionReference}</td>
                            <td className="p-3">
                              <span className={`px-2 py-1 rounded text-xs ${
                                transaction.transactionType === 'DEPOSIT' ? 'bg-green-200 text-green-800' :
                                transaction.transactionType === 'WITHDRAWAL' ? 'bg-red-200 text-red-800' :
                                transaction.transactionType === 'TRANSFER' ? 'bg-blue-200 text-blue-800' :
                                'bg-purple-200 text-purple-800'
                              }`}>
                                {transaction.transactionType}
                              </span>
                            </td>
                            <td className="p-3">{transaction.fromAccount?.accountNumber || 'N/A'}</td>
                            <td className="p-3">{transaction.toAccount?.accountNumber || 'N/A'}</td>
                            <td className="p-3">${transaction.amount?.toFixed(2)}</td>
                            <td className="p-3">${transaction.fee?.toFixed(2)}</td>
                            <td className="p-3">
                              <span className={`px-2 py-1 rounded text-xs ${
                                transaction.status === 'COMPLETED' ? 'bg-green-200 text-green-800' :
                                transaction.status === 'PENDING' ? 'bg-yellow-200 text-yellow-800' :
                                transaction.status === 'FAILED' ? 'bg-red-200 text-red-800' :
                                'bg-gray-200 text-gray-800'
                              }`}>
                                {transaction.status}
                              </span>
                            </td>
                            <td className="p-3">{transaction.description}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {transactions.length === 0 && (
                      <p className="text-center text-gray-500 py-4">No transactions found</p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-gray-600 mt-6">
          <p>Mobile Banking API Frontend - Created for Shady Ahmed's Banking Project</p>
        </div>
      </div>
    </div>
  );
}

export default App;