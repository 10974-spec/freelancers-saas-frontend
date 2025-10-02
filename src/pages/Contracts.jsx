import React, { useState, useEffect } from 'react';
import { Plus, Search, FileSignature, Calendar, DollarSign, MoreVertical, Send, Edit, Trash2 } from 'lucide-react';
import { contractsAPI } from '../services/api';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../components/ui/Table';
import { formatCurrency, formatDate, getStatusColor } from '../utils/formatters';
import Loader from '../components/ui/Loader';
import Modal from '../components/ui/Modal';

const Contracts = () => {
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);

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

  const handleSendContract = async (contractId) => {
    try {
      await contractsAPI.send(contractId);
      fetchContracts(); // Refresh list
    } catch (error) {
      console.error('Failed to send contract:', error);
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
        <Button onClick={() => setShowCreateModal(true)}>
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
                          className="p-1 hover:bg-gray-100 rounded"
                          title="Send to Client"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      )}
                      <button className="p-1 hover:bg-gray-100 rounded">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-1 hover:bg-gray-100 rounded text-danger-600">
                        <Trash2 className="w-4 h-4" />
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
              <Button onClick={() => setShowCreateModal(true)} className="mt-4">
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
        onClose={() => setShowCreateModal(false)}
        title="Create New Contract"
        size="lg"
      >
        <div className="p-6">
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Contract Title
                </label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="e.g., Website Development Agreement"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Client
                </label>
                <select className="input-field">
                  <option value="">Select a client</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                rows={3}
                className="input-field"
                placeholder="Describe the contract scope..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Contract Value
                </label>
                <input
                  type="number"
                  className="input-field"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Start Date
                </label>
                <input
                  type="date"
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  End Date
                </label>
                <input
                  type="date"
                  className="input-field"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setShowCreateModal(false)}
              >
                Cancel
              </Button>
              <Button>
                Create Contract
              </Button>
            </div>
          </form>
        </div>
      </Modal>
    </div>
  );
};

export default Contracts;