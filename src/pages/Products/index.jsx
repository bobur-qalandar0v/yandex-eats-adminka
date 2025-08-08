import { Button, Image, Popconfirm, Space, Table } from "antd";
import React, { useEffect, useState } from "react";
import { API } from "../../API";
import { urls } from "../../constants/urls";
import { useNavigate } from "react-router-dom";

function ProductsPage() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  const getProducts = () => {
    API.get(`${urls.products.get}`).then((res) => {
      setProducts(res.data);
    });
  };

  const handleView = (record) => {
    navigate(`/products/${record.id}`, { state: { product: record } });
  };

  useEffect(() => {
    getProducts();
  }, []);

  const columns = [
    {
      title: "Id",
      dataIndex: "id",
    },
    {
      title: "Name",
      dataIndex: "name",
    },
    {
      title: "Type",
      dataIndex: "type",
    },
    {
      title: "Time",
      dataIndex: "time",
    },
    {
      title: "Rate",
      dataIndex: "rate",
    },
    {
      title: "Image",
      dataIndex: "image",
      render: (image) => {
        return (
          <Image
            width={60}
            height={60}
            src={image}
            style={{ objectFit: "cover" }}
          />
        );
      },
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space size="middle">
          <Button
            color="primary"
            variant="outlined"
            onClick={() => handleEdit(record)}
          >
            Edit
          </Button>
          <Popconfirm
            title="Delete"
            description="Are you sure to delete this product?"
            okText="Yes"
            cancelText="No"
            onConfirm={() => handleDelete(record)}
          >
            <Button color="danger" variant="outlined">
              Delete
            </Button>
          </Popconfirm>
          <Button
            color="orange"
            variant="outlined"
            onClick={() => handleView(record)}
          >
            View
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      {/* <Button
        type="primary"
        style={{ marginBottom: 24, float: "right" }}
      >Add </Button> */}
      <Table
        columns={columns}
        dataSource={products}
        rowKey={"id"}
        style={{ height: "100%", overflowY: "scroll" }}
      />
    </>
  );
}

export default ProductsPage;
