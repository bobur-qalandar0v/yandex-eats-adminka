import { Button, Image, Popconfirm, Space, Table, Typography } from "antd";
import React, { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { API } from "../../API";
import { urls } from "../../constants/urls";
import ProductDrawer from "./ProductDrawer";

const { Title } = Typography;

function ProductDetailPage() {
  const { id } = useParams();

  const [product, setProduct] = useState([]);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [types, setTypes] = useState([]);

  const [open, setOpen] = useState(false);
  const [editingData, setEditingData] = useState(null);

  const showDrawer = () => {
    setOpen(true);
  };

  const closeDrawer = () => {
    setOpen(false);
  };

  const fetchProduct = async () => {
    const res = await API.get(`${urls.products.get}/${id}`);
    setProduct(res.data?.foods);
    setRelatedProducts(res.data);
    setTypes(res.data?.types);
  };

  const handleEditProduct = (data) => {
    setEditingData(data);
    showDrawer();
  };

  const handleDeleteProduct = async (productId) => {
    try {
      const res = await API.get(`${urls.products.get}/${id}`);
      const oldFoods = res.data?.foods || [];

      const updataFoods = oldFoods.filter((food) => food.id !== productId);

      await API.patch(`${urls.products.foods.edit(id)}`, {
        foods: updataFoods,
      });

      fetchProduct();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  const columns = [
    {
      title: "ID",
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
  ];

  const typesColumn = [
    {
      title: "ID",
      dataIndex: "id",
    },
    {
      title: "Turkum nomi",
      dataIndex: "TypeName",
    },
    {
      title: "Amallar",
      dataIndex: "actions",
      render: (_, record) => (
        <Space size="middle">
          <Button
            color="primary"
            variant="outlined"
            // onClick={() => handleEditType(record)}
          >
            Edit
          </Button>
          <Popconfirm
            title="Delete"
            description="Are you sure delete this type"
            okText="Yes"
            cancelText="No"
            // onConfirm={() => handleDeleteType(record.id)}
          >
            <Button color="danger" variant="outlined">
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const relatedProductsColumns = [
    {
      title: "ID",
      dataIndex: "id",
      width: 60,
    },
    {
      title: "Nomi",
      dataIndex: "name",
    },
    {
      title: "Turkum (type)",
      dataIndex: "type",
    },
    {
      title: "Narxi",
      dataIndex: "price",
    },
    {
      title: "Og'irligi",
      dataIndex: "weight",
    },
    {
      title: "Rasm",
      dataIndex: "image",
      render: (image) => (
        <Image
          width={60}
          height={60}
          src={image}
          style={{ objectFit: "cover" }}
        />
      ),
    },
    {
      title: "Amallar",
      dataIndex: "actions",
      render: (_, record) => (
        <Space size="middle">
          <Button
            color="primary"
            variant="outlined"
            onClick={() => handleEditProduct(record)}
          >
            Edit
          </Button>
          <Popconfirm
            title="Delete"
            description="Are you sure delete this type"
            okText="Yes"
            cancelText="No"
            onConfirm={() => handleDeleteProduct(record.id)}
          >
            <Button color="danger" variant="outlined">
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: "24px" }}>
      <Title level={2}>Mahsulot Tafsilotlari</Title>
      <Table
        columns={columns}
        dataSource={[relatedProducts]}
        pagination={false}
        rowKey="id"
        style={{ marginBottom: "40px", height: "100%", overflowY: "scroll" }}
      />

      <div className="title-wrap">
        <Title level={3}>Mahsulot menulari</Title>
        <Button type="primary">+ Add new type</Button>
      </div>
      <Table columns={typesColumn} dataSource={types} rowKey="id" />

      <div className="title-wrap">
        <Title level={3}>Shu turkumga tegishli mahsulotlar</Title>
        <Button
          type="primary"
          onClick={showDrawer}
          disabled={types.length === 0 ? true : false}
        >
          + Add new product
        </Button>
      </div>
      <Table
        columns={relatedProductsColumns}
        dataSource={product}
        rowKey="id"
      />

      <ProductDrawer
        onClose={closeDrawer}
        open={open}
        getProducts={fetchProduct}
        editingData={editingData}
        setEditingData={setEditingData}
        productId={id}
        types={types}
      />
    </div>
  );
}

export default ProductDetailPage;
