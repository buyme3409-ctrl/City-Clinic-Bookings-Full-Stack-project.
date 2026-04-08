import React, { useState, useCallback } from 'react';

import { Container, Table, Button, Form, Card, Row, Col } from 'react-bootstrap';

import 'bootstrap/dist/css/bootstrap.min.css';



const API_URL = "https://3874d5c3-d2f6-4372-94d6-dcc1f1b2a97c-00-2hwb3644cbu8n.pike.replit.dev/bookings"; // Added /bookings



function App() {

  const [bookings, setBookings] = useState([]);

  const [formData, setFormData] = useState({ patientName: '', doctor: '', date: '', time: '' });

  const [editingId, setEditingId] = useState(null);



  const fetchBookings = useCallback(async () => {

    try {

      const res = await fetch(API_URL);

      const data = await res.json();



      //  Ensure 'data' is actually an array

      // If the API sends { "bookings": [] }, use data.bookings

      if (Array.isArray(data)) {

        setBookings(data);

      } else if (data && Array.isArray(data.bookings)) {

        setBookings(data.bookings);

      } else {

        console.error("API did not return an array:", data);

        setBookings([]); // Fallback to empty array to prevent crash

      }

    } catch (err) {

      console.error("Failed to fetch:", err);

      setBookings([]); // Fallback on error

    }

  }, []);



  const handleSubmit = async (e) => {

    e.preventDefault();



    const method = editingId ? 'PUT' : 'POST';

    const url = editingId ? `${API_URL}/${editingId}` : API_URL;



    try {

      await fetch(url, {

        method,

        headers: { 'Content-Type': 'application/json' },

        body: JSON.stringify(formData)

      });



      setFormData({ patientName: '', doctor: '', date: '', time: '' });

      setEditingId(null);

      fetchBookings(); // Now it can find this function

    } catch (err) {

      console.error("Submit error:", err);

    }

  };



  const deleteBooking = async (id) => {

    try {

      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });

      fetchBookings(); // Now it can find this function

    } catch (err) {

      console.error("Delete error:", err);

    }

  };



  const startEdit = (booking) => {

    setEditingId(booking.id);

    setFormData({ ...booking });

  };



  return (

    <Container className="mt-5">

      <h2 className="text-primary mb-4">City Health Clinic Bookings</h2>



      <Row>

        <Col md={4}>

          <Card className="p-3 shadow-sm">

            <h4>{editingId ? 'Edit Appointment' : 'New Appointment'}</h4>

            <Form onSubmit={handleSubmit}>

              <Form.Group className="mb-2">

                <Form.Label>Patient Name</Form.Label>

                <Form.Control value={formData.patientName} onChange={e => setFormData({ ...formData, patientName: e.target.value })} required />

              </Form.Group>

              <Form.Group className="mb-2">

                <Form.Label>Doctor</Form.Label>

                <Form.Control value={formData.doctor} onChange={e => setFormData({ ...formData, doctor: e.target.value })} required />

              </Form.Group>

              <Form.Group className="mb-2">

                <Form.Label>Date (String)</Form.Label>

                <Form.Control placeholder="e.g. 2026-04-10" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} required />

              </Form.Group>

              <Form.Group className="mb-3">

                <Form.Label>Time (String)</Form.Label>

                <Form.Control placeholder="e.g. 2:00 PM" value={formData.time} onChange={e => setFormData({ ...formData, time: e.target.value })} required />

              </Form.Group>

              <Button variant={editingId ? "warning" : "success"} type="submit" className="w-100">

                {editingId ? 'Update Booking' : 'Confirm Booking'}

              </Button>

            </Form>

          </Card>

        </Col>



        <Col md={8}>

          <Table striped bordered hover responsive>

            <thead className="table-dark">

              <tr>

                <th>Patient</th>

                <th>Doctor</th>

                <th>Date</th>

                <th>Time</th>

                <th>Actions</th>

              </tr>

            </thead>

            <tbody>

              {bookings.map(b => (

                <tr key={b.id}>

                  <td>{b.patientName}</td>

                  <td>{b.doctor}</td>

                  <td>{b.date}</td>

                  <td>{b.time}</td>

                  <td>

                    <Button variant="outline-primary" size="sm" className="me-2" onClick={() => startEdit(b)}>Edit</Button>

                    <Button variant="outline-danger" size="sm" onClick={() => deleteBooking(b.id)}>Delete</Button>

                  </td>

                </tr>

              ))}

            </tbody>

          </Table>

        </Col>

      </Row>

    </Container>

  );

}



export default App;