import React from "react";
import { Avatar, Flex, Typography } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { Header } from "antd/es/layout/layout";
import Logout from "../pages/Logout";

function HeaderComponent() {
  return (
    <>
      <Header
        style={{
          padding: "0 24px",
          background: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "end",
        }}
      >
        <Flex align="center" justify="space-between">
          <Logout>
            <Flex
              align="center"
              justify="center"
              gap="12px"
              style={{ cursor: "pointer" }}
            >
              <Avatar size="large" icon={<UserOutlined />} />
              <Typography.Paragraph style={{ margin: 0 }}>
                bobur_qalandar0v
              </Typography.Paragraph>
            </Flex>
          </Logout>
        </Flex>
      </Header>
    </>
  );
}

export default HeaderComponent;
