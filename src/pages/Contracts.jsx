import React, { useState, useEffect } from 'react';
import { Plus, Search, FileSignature, Send, Edit, Trash2 } from 'lucide-react';
import { contractsAPI, clientsAPI } from '../services/api';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../components/ui/Table';
import { formatCurrency, formatDate, getStatusColor } from '../utils/formatters';
import Loader from '../components/ui/Loader';
import Modal from '../components/ui/Modal';

const Contracts = () => {
  const [contracts, setContracts] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [clientsLoading, setClientsLoading] = useState(false);
  const [creating, setCreating] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    title: '',
    client: '',
    description: '',
    contractNumber: '',
    value: '',
    currency: 'USD',
    startDate: '',
    endDate: '',
    status: 'draft',
    terms: ''
  });

  useEffect(() => {
    fetchContracts();
  }, []);

  const fetchContracts = async () => {
    try {
      const response = await contractsAPI.getAll();
      setContracts(response.data.data);
    } catch (error) {
      console.error('Failed to fetch contracts:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchClients = async () => {
    try {
      setClientsLoading(true);
      const response = await clientsAPI.getAll();
      setClients(response.data.data || response.data);
    } catch (error) {
      console.error('Failed to fetch clients:', error);
    } finally {
      setClientsLoading(false);
    }
  };

  const handleOpenCreateModal = () => {
    setShowCreateModal(true);
    fetchClients();
    // Generate contract number
    const contractNumber = `CON-${new Date().getFullYear()}-${String(contracts.length + 1).padStart(3, '0')}`;
    setFormData(prev => ({
      ...prev,
      contractNumber
    }));
  };

  const handleCloseCreateModal = () => {
    setShowCreateModal(false);
    // Reset form when closing modal
    setFormData({
      title: '',
      client: '',
      description: '',
      contractNumber: '',
      value: '',
      currency: 'USD',
      startDate: '',
      endDate: '',
      status: 'draft',
      terms: ''
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCreateContract = async (e) => {
    e.preventDefault();
    
    try {
      setCreating(true);
      
      // Prepare the data for API - matching your backend schema
      const contractData = {
        title: formData.title,
        client: formData.client,
        description: formData.description,
        contractNumber: formData.contractNumber,
        value: parseFloat(formData.value),
        currency: formData.currency,
        startDate: formData.startDate,
        endDate: formData.endDate,
        status: formData.status,
        terms: formData.terms || "Standard payment terms apply"
      };

      console.log('Creating contract with data:', contractData);

      const response = await contractsAPI.create(contractData);
      
      console.log('Contract created successfully:', response.data);
      
      // Refresh the contracts list
      await fetchContracts();
      
      // Close modal and reset form
      handleCloseCreateModal();
      
      // Show success message
      alert('Contract created successfully!');
      
    } catch (error) {
      console.error('Failed to create contract:', error);
      console.error('Error details:', error.response?.data);
      alert('Failed to create contract. Please try again.');
    } finally {
      setCreating(false);
    }
  };

  const handleSendContract = async (contractId) => {
    try {
      await contractsAPI.send(contractId);
      fetchContracts(); // Refresh list
      alert('Contract sent to client successfully!');
    } catch (error) {
      console.error('Failed to send contract:', error);
      alert('Failed to send contract. Please try again.');
    }
  };

  const handleDeleteContract = async (contractId) => {
    if (window.confirm('Are you sure you want to delete this contract?')) {
      try {
        await contractsAPI.delete(contractId);
        fetchContracts(); // Refresh list
        alert('Contract deleted successfully!');
      } catch (error) {
        console.error('Failed to delete contract:', error);
        alert('Failed to delete contract. Please try again.');
      }
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Contracts</h1>
          <p className="text-gray-600">Manage your client contracts and agreements</p>
        </div>
        <Button onClick={handleOpenCreateModal}>
          <Plus className="w-4 h-4 mr-2" />
          New Contract
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search contracts..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 w-full sm:w-64"
              />
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Contract #</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Start Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {contracts.map((contract) => (
                <TableRow key={contract._id}>
                  <TableCell className="font-medium">
                    {contract.contractNumber}
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium text-gray-900">{contract.title}</div>
                      {contract.description && (
                        <div className="text-sm text-gray-500 truncate max-w-xs">
                          {contract.description}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    {contract.client?.name || 'N/A'}
                  </TableCell>
                  <TableCell className="font-medium">
                    {formatCurrency(contract.value, contract.currency)}
                  </TableCell>
                  <TableCell>
                    {formatDate(contract.startDate)}
                  </TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(contract.status)}`}>
                      {contract.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {contract.status === 'draft' && (
                        <button 
                          onClick={() => handleSendContract(contract._id)}
                          className="p-1 hover:bg-gray-100 rounded transition-colors"
                          title="Send to Client"
                        >
                          <Send className="w-4 h-4 text-blue-600" />
                        </button>
                      )}
                      <button 
                        className="p-1 hover:bg-gray-100 rounded transition-colors"
                        title="Edit Contract"
                      >
                        <Edit className="w-4 h-4 text-gray-600" />
                      </button>
                      <button 
                        onClick={() => handleDeleteContract(contract._id)}
                        className="p-1 hover:bg-gray-100 rounded transition-colors"
                        title="Delete Contract"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {contracts.length === 0 && (
            <div className="text-center py-12">
              <FileSignature className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No contracts found</p>
              <Button onClick={handleOpenCreateModal} className="mt-4">
                <Plus className="w-4 h-4 mr-2" />
                Create Your First Contract
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Create Contract Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={handleCloseCreateModal}
        title="Create New Contract"
        size="lg"
      >
        <div className="p-6">
          <form onSubmit={handleCreateContract} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Contract Title *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="e.g., Website Development Agreement"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Client *
                </label>
                <select 
                  name="client"
                  value={formData.client}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  disabled={clientsLoading}
                  required
                >
                  <option value="">Select a client</option>
                  {clients.map((client) => (
                    <option key={client._id} value={client._id}>
                      {client.name}
                    </option>
                  ))}
                </select>
                {clientsLoading && (
                  <p className="text-sm text-gray-500 mt-1">Loading clients...</p>
                )}
                {!clientsLoading && clients.length === 0 && (
                  <p className="text-sm text-gray-500 mt-1">No clients available. Please create a client first.</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Contract Number
                </label>
                <input
                  type="text"
                  name="contractNumber"
                  value={formData.contractNumber}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-gray-50"
                  placeholder="Auto-generated"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select 
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="draft">Draft</option>
                  <option value="sent">Sent</option>
                  <option value="active">Active</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                rows={3}
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Describe the contract scope..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Contract Value *
                </label>
                <div className="flex">
                  <select 
                    name="currency"
                    value={formData.currency}
                    onChange={handleInputChange}
                    className="w-20 px-2 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-primary-500 border-r-0"
                  >
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="GBP">GBP</option>
                    <option value="KES">KES</option>
                  </select>
                  <input
                    type="number"
                    name="value"
                    value={formData.value}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Start Date *
                </label>
                <input
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  End Date
                </label>
                <input
                  type="date"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Terms & Conditions
              </label>
              <textarea
                rows={3}
                name="terms"
                value={formData.terms}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Enter contract terms and conditions..."
              />
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={handleCloseCreateModal}
                disabled={creating}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={creating}>
                {creating ? 'Creating...' : 'Create Contract'}
              </Button>
            </div>
          </form>
        </div>
      </Modal>
    </div>
  );
};

export default Contracts;