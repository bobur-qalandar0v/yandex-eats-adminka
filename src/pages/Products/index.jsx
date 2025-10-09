import { Button, Image, Popconfirm, Space, Table } from "antd";
import React, { useEffect, useState } from "react";
import { API } from "../../API";
import { urls } from "../../constants/urls";
import { useNavigate } from "react-router-dom";
import ShopDrawer from "./ShopDrawer";

function ProductsPage() {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [editingData, setEditingData] = useState(null);

  const getProducts = () => {
    API.get(`${urls.products.get}`).then((res) => {
      setProducts(res.data);
    });
  };

  const showDrawer = () => {
    setOpen(true);
  };

  const CloseDrawer = () => {
    setOpen(false);
  };

  const handleEditShop = (data) => {
    showDrawer();
    setEditingData(data);
  };

  const handleDeleteShop = (data) => {
    API.delete(urls.products.delete(data.id)).then((res) => {
      if (res.status == 200) {
        getProducts();
      }
    });
  };

  const handleView = (record) => {
    navigate(`/products/${record.id}`);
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
            onClick={() => handleEditShop(record)}
          >
            Edit
          </Button>
          <Popconfirm
            title="Delete"
            description="Are you sure to delete this product?"
            okText="Yes"
            cancelText="No"
            onConfirm={() => handleDeleteShop(record)}
          >
            <Button color="danger" variant="outlined">
              Delete
            </Button>
          </Popconfirm>
          <Button
            color="green"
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
      <Button
        type="primary"
        style={{ marginBottom: 24, float: "right" }}
        onClick={showDrawer}
      >
        + Add Shop
      </Button>
      <Table columns={columns} dataSource={products} rowKey={"id"} />

      <ShopDrawer
        open={open}
        onClose={CloseDrawer}
        getProducts={getProducts}
        editingData={editingData}
        setEditingData={setEditingData}
      />
    </>
  );
}

export default ProductsPage;
