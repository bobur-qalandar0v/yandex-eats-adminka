import { Button, Image, Popconfirm, Space, Table, Typography } from "antd";
import React, { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { API } from "../../API";
import { urls } from "../../constants/urls";

const { Title } = Typography;

function ProductDetailPage() {
  const { id } = useParams();
  const location = useLocation();
  const [product, setProduct] = useState([]);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [types, setTypes] = useState([]);

  // Faqat kerak bo‘lsa productni API orqali olib kel
  const fetchProduct = async () => {
    const res = await API.get(`${urls.products.get}/${id}`);
    setProduct(res.data?.foods);
    setRelatedProducts(res.data);
    setTypes(res.data?.types);
  };

  //   console.log("related", relatedProducts);
  //   console.log("product", product);

  useEffect(() => {
    fetchProduct();
    // fetchRelatedProducts();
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
      render: (price) => `${price} ₽`,
    },
    {
      title: "Og'irligi",
      dataIndex: "weight",
      render: (weight) => weight || "Noma'lum",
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
        <Title level={3}>Shu turkumdagi boshqa mahsulotlar</Title>
        <Button type="primary">+ Add new product</Button>
      </div>
      <Table
        columns={relatedProductsColumns}
        dataSource={product}
        rowKey="id"
      />
    </div>
  );
}

export default ProductDetailPage;
