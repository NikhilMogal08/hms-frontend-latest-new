import React, { useEffect, useState } from "react";
import axios from "axios";
import AuthHeader from "../../utils/AuthHeader";
import { Card, Container, Row, Col, Spinner, Alert } from "react-bootstrap";

const AdminDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const header = AuthHeader();
    console.log("Auth Header:", header);
    axios
      .get("http://localhost:7275/api/dashboard/admin", {
        headers: AuthHeader(),
      })
      .then((res) => {
        setDashboardData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to load admin dashboard");
        console.log(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <Spinner animation="border" variant="primary" />;
  if (error) return <Alert variant="danger">{error}</Alert>;

  return (
    <Container className="mt-4">
      <h2 className="mb-4 text-center">Admin Dashboard</h2>
      <Row className="mb-3">
        <Col md={3}>
          <Card bg="success" text="white" className="text-center p-3">
            <Card.Title>Today's Revenue</Card.Title>
            <Card.Text>₹ {dashboardData.dailyRevenue}</Card.Text>
          </Card>
        </Col>
        <Col md={3}>
          <Card bg="info" text="white" className="text-center p-3">
            <Card.Title>Weekly Revenue</Card.Title>
            <Card.Text>₹ {dashboardData.weeklyRevenue}</Card.Text>
          </Card>
        </Col>
        <Col md={3}>
          <Card bg="warning" text="dark" className="text-center p-3">
            <Card.Title>Monthly Revenue</Card.Title>
            <Card.Text>₹ {dashboardData.monthlyRevenue}</Card.Text>
          </Card>
        </Col>
        <Col md={3}>
          <Card bg="dark" text="white" className="text-center p-3">
            <Card.Title>Yearly Revenue</Card.Title>
            <Card.Text>₹ {dashboardData.yearlyRevenue}</Card.Text>
          </Card>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={4}>
          <Card className="text-center">
            <Card.Body>
              <Card.Title>Total Bookings</Card.Title>
              <Card.Text>{dashboardData.totalBookings}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="text-center">
            <Card.Body>
              <Card.Title>Occupancy Rate</Card.Title>
              <Card.Text>{dashboardData.occupancyRate}%</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="text-center">
            <Card.Body>
              <Card.Title>Rooms Under Maintenance</Card.Title>
              <Card.Text>{dashboardData.maintenanceRoomsCount}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <h5>Top Recommended Rooms</h5>
        {dashboardData.recommendedRooms.map((room) => (
          <Col md={4} key={room.id} className="mb-3">
            <Card>
              <Card.Img
                variant="top"
                src={room.imageUrls?.[0] || "/default-room.jpg"}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <Card.Body>
                <Card.Title>{room.roomNumber} - {room.type}</Card.Title>
                <Card.Text>Rating: ⭐ {room.rating}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default AdminDashboard;
