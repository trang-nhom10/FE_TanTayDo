import { Row, Col } from "antd";
import {
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  FacebookFilled,
} from "@ant-design/icons";

import Logo from "../../../assets/logo.png";

const Footer = () => {
  return (
    <div className="footer">
      <Row gutter={[40, 30]}>
        <Col xs={24} md={8}>
          <div className="footer-left">
            <div className="footer-logo">
              <img src={Logo} alt="logo" />
              <div>
                <h3>PHÒNG KHÁM MẮT TÂN TÂY ĐÔ</h3>
              </div>
            </div>

            <p>Chi nhánh thuộc Công ty Cổ phần Y – Dược Hưng Thành</p>

            <p>Mã số thuế: 0107008474-001</p>
          </div>
        </Col>

        <Col xs={24} md={8}>
          <div className="footer-contact">
            <h3>Thông tin liên hệ</h3>

            {/* <div className="contact-item">
              <MailOutlined />
              <span>vienmatquoctednd@gmail.com</span>
            </div> */}

            <div className="contact-item">
              <PhoneOutlined />
              <span>Hotline: 0339920824</span>
            </div>

            <div className="contact-item">
              <a
                href="https://www.facebook.com/Phongkhamnhankhoa/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FacebookFilled />
                <span> Phòng khám mắt Tân Tây Đô</span>
              </a>
            </div>

            <div className="contact-item">
              <EnvironmentOutlined />
              <span>
                <a
                  style={{ color: "#c5bfbf" }}
                  href="https://www.google.com/maps?cid=3659827152664109699&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAEYASAB&hl=vi&source=embed"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Địa chỉ: BT4 Ô 8 KĐT Tân Tây Đô, Tân Lập, Đan Phượng, Hà Nội
                </a>
              </span>
            </div>
          </div>
        </Col>

        <Col xs={24} md={8}>
          <div className="footer-time">
            <h3>Thời gian làm việc</h3>

            <p>Thứ 2: 07h00 - 17h00</p>
            <p>Thứ 3: 07h00 - 17h00</p>
            <p>Thứ 4: 07h00 - 17h00</p>
            <p>Thứ 5: 07h00 - 17h00</p>
            <p>Thứ 6: 07h00 - 17h00</p>
            <p>Thứ 7: 07h00 - 17h00</p>
            <p>Chủ nhật: 07h00 - 17h00</p>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default Footer;
