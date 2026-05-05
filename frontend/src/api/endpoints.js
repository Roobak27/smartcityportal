import api from './axios';

export const authAPI = {
  register: data => api.post('/auth/register', data),
  login:    data => api.post('/auth/login', data),
};

export const complaintAPI = {
  create:    formData => api.post('/complaints', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  getMine:   ()       => api.get('/complaints/my'),
  getById:   id       => api.get(`/complaints/${id}`),
  deleteOne: id       => api.delete(`/complaints/${id}`),
};

export const paymentAPI = {
  pay:     data => api.post('/payments', data),
  getMine: ()   => api.get('/payments/my'),
};

export const announcementAPI = {
  getAll: () => api.get('/announcements'),
};

export const servicesAPI = {
  getAll:       ()       => api.get('/services'),
  getByCategory: cat     => api.get(`/services?category=${cat}`),
};

export const feedbackAPI = {
  submit:        data => api.post('/feedback', data),
  getAll:        ()   => api.get('/feedback'),
  averageRating: ()   => api.get('/feedback/rating'),
};

export const adminAPI = {
  getStats:           ()         => api.get('/admin/stats'),
  getAllComplaints:    ()         => api.get('/admin/complaints'),
  updateStatus:       (id, status) => api.patch(`/admin/complaints/${id}/status`, { status }),
  getAllUsers:         ()         => api.get('/admin/users'),
  toggleUser:         id         => api.patch(`/admin/users/${id}/toggle`),
  createAnnouncement: data       => api.post('/admin/announcements', data),
  deleteAnnouncement: id         => api.delete(`/admin/announcements/${id}`),
  getAllPayments:      ()         => api.get('/admin/payments'),
  createService:      data       => api.post('/admin/services', data),
  deleteService:      id         => api.delete(`/admin/services/${id}`),
};
