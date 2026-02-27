import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Button, Row, Col, Card, Badge } from 'react-bootstrap';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCalendarAlt, FaEdit, FaLock, FaShieldAlt, FaBell, FaSignOutAlt, FaUserCircle } from 'react-icons/fa';

const AccountSettings = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <>
      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        .mobile-container {
          background: linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%);
          min-height: 100vh;
          position: relative;
          overflow: hidden;
        }

        .mobile-container::before {
          content: '';
          position: absolute;
          top: -50%;
          right: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(108, 99, 255, 0.05) 0%, transparent 70%);
          animation: rotate 30s linear infinite;
        }

        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .popx-header {
          background: linear-gradient(135deg, #6C63FF 0%, #8b85ff 100%);
          color: white;
          padding: 30px 10px;
          text-align: center;
          font-weight: bold;
          font-size: 28px;
          position: relative;
          z-index: 1;
          border-bottom: none;
          box-shadow: 0 10px 30px rgba(108, 99, 255, 0.2);
          overflow: hidden;
        }

        .popx-header::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect fill="none" width="100" height="100"/><path d="M0,0 L100,100 M100,0 L0,100" stroke="rgba(255,255,255,0.1)" stroke-width="0.5"/></svg>');
          background-size: 20px 20px;
          opacity: 0.5;
        }

        .profile-card {
          background: white;
          margin: -20px 20px 20px;
          border-radius: 20px;
          padding: 30px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
          position: relative;
          z-index: 2;
          animation: slideIn 0.5s ease-out;
        }

        .popx-avatar {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6C63FF 0%, #9B94FF 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 32px;
          font-weight: bold;
          position: relative;
          box-shadow: 0 5px 15px rgba(108, 99, 255, 0.3);
        }

        .popx-status-dot {
          width: 20px;
          height: 20px;
          background-color: #27ae60;
          border-radius: 50%;
          position: absolute;
          bottom: 5px;
          right: 5px;
          border: 3px solid white;
          animation: pulse 2s infinite;
        }

        .profile-name {
          font-size: 24px;
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 5px;
        }

        .profile-email {
          font-size: 16px;
          color: #6c757d;
          margin-bottom: 10px;
        }

        .profile-bio {
          font-size: 15px;
          color: #495057;
          line-height: 1.5;
          margin-bottom: 20px;
        }

        .profile-info-item {
          display: flex;
          align-items: center;
          margin-bottom: 12px;
          font-size: 14px;
          color: #495057;
        }

        .profile-info-item svg {
          margin-right: 10px;
          color: #6C63FF;
          font-size: 16px;
        }

        .btn-popx {
          background: linear-gradient(135deg, #6C63FF 0%, #8b85ff 100%) !important;
          border: none !important;
          color: white !important;
          border-radius: 12px !important;
          padding: 12px 20px !important;
          font-weight: 600 !important;
          font-size: 15px !important;
          transition: all 0.3s ease !important;
          box-shadow: 0 4px 15px rgba(108, 99, 255, 0.3) !important;
          position: relative !important;
          overflow: hidden !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
        }

        .btn-popx:hover {
          transform: translateY(-2px) !important;
          box-shadow: 0 6px 20px rgba(108, 99, 255, 0.4) !important;
        }

        .btn-popx:active {
          transform: translateY(0) !important;
        }

        .btn-popx svg {
          margin-right: 8px;
        }

        .btn-popx-secondary {
          background: linear-gradient(135deg, #e0e0e0 0%, #f5f5f5 100%) !important;
          border: none !important;
          color: #6c757d !important;
          border-radius: 12px !important;
          padding: 12px 20px !important;
          font-weight: 600 !important;
          font-size: 15px !important;
          transition: all 0.3s ease !important;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1) !important;
          position: relative !important;
          overflow: hidden !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
        }

        .btn-popx-secondary:hover {
          background: linear-gradient(135deg, #d0d0d0 0%, #e5e5e5 100%) !important;
          transform: translateY(-2px) !important;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15) !important;
        }

        .btn-popx-secondary:active {
          transform: translateY(0) !important;
        }

        .btn-popx-secondary svg {
          margin-right: 8px;
        }

        .badge-popx {
          background: linear-gradient(135deg, #6C63FF 0%, #8b85ff 100%) !important;
          color: white !important;
          padding: 5px 10px !important;
          border-radius: 20px !important;
          font-size: 12px !important;
          font-weight: 600 !important;
        }

        .info-card {
          background: rgba(108, 99, 255, 0.05);
          border-radius: 15px;
          padding: 15px;
          margin-top: 20px;
        }

        .info-card-title {
          font-size: 16px;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 10px;
          display: flex;
          align-items: center;
        }

        .info-card-title svg {
          margin-right: 8px;
          color: #6C63FF;
        }
      `}</style>

      <div className="mobile-container">
        <div className="popx-header">
          <FaUserCircle size={40} style={{ marginBottom: '10px' }} />
          Account Settings
        </div>
        
        <div className="profile-card">
          <Row className="align-items-center mb-4">
            <Col xs="auto">
              <div className="popx-avatar">
                MD
                <div className="popx-status-dot"></div>
              </div>
            </Col>
            <Col>
              <h3 className="profile-name">Marry Doe</h3>
              <p className="profile-email">marry.doe@popx.com</p>
              <Badge className="badge-popx">PRO Member</Badge>
            </Col>
          </Row>
          
          <div className="profile-bio">
            Full-stack developer passionate about creating intuitive user experiences with React and React Bootstrap. 
            I love turning complex problems into simple, beautiful designs. When I'm not coding, 
            you'll find me exploring new technologies or contributing to open-source projects.
          </div>
          
          <div className="info-card">
            <div className="info-card-title">
              <FaUser />
              Personal Information
            </div>
            <div className="profile-info-item">
              <FaEnvelope />
              marry.doe@popx.com
            </div>
            <div className="profile-info-item">
              <FaPhone />
              +1 (555) 123-4567
            </div>
            <div className="profile-info-item">
              <FaMapMarkerAlt />
              San Francisco, CA
            </div>
            <div className="profile-info-item">
              <FaCalendarAlt />
              Joined January 2023
            </div>
          </div>
          
          <div className="d-grid gap-2 mt-4">
            <Button className="btn-popx">
              <FaEdit />
              Edit Profile
            </Button>
            <Button className="btn-popx-secondary">
              <FaLock />
              Change Password
            </Button>
            <Button className="btn-popx-secondary">
              <FaShieldAlt />
              Privacy Settings
            </Button>
            <Button className="btn-popx-secondary">
              <FaBell />
              Notification Settings
            </Button>
            <Button className="btn-popx-secondary" onClick={handleLogout}>
              <FaSignOutAlt />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AccountSettings;