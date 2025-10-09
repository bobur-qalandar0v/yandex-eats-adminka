import { Button, Drawer, Form, Input, InputNumber, Select } from "antd";
import React, { useEffect, useState } from "react";
import { API } from "../../API";
import { urls } from "../../constants/urls";

function ProductDrawer({
  open,
  onClose,
  editingData,
  getProducts,
  setEditingData,
  productId,
  types,
}) {
  const [form] = Form.useForm();

  const [loading, setLoading] = useState(false);

  const closeDrawer = () => {
    onClose();
    form.resetFields();
    setEditingData(null);
  };

  const addProduct = async (data) => {
    try {
      setLoading(true);
      const res = await API.get(`${urls.products.get}/${productId}`);
      const oldFoods = res.data.foods || [];

      const newProduct = {
        id: oldFoods.length + 1,
        ...data,
      };

      const updatedFoods = [...oldFoods, newProduct];

      await API.patch(`${urls.products.foods.add(productId)}`, {
        foods: updatedFoods,
      });

      getProducts();
      closeDrawer();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const editProduct = async (data) => {
    if (editingData && editingData.id) {
      try {
        setLoading(true);
        const res = await API.get(`${urls.products.get}/${productId}`);
        const oldFoods = res.data.foods || [];

        const updatedFoods = oldFoods.map((food) =>
          food.id === editingData.id ? { ...food, ...data } : food
        );

        await API.patch(`${urls.products.foods.edit(productId)}`, {
          foods: updatedFoods,
        });

        getProducts();
        closeDrawer();
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
  };

  const onSubmit = (data) => {
    editingData === null ? addProduct(data) : editProduct(data);
  };

  useEffect(() => {
    if (editingData !== null && editingData.id !== null) {
      form.setFieldsValue(editingData);
    }
  }, [editingData]);

  return (
    <div>
      <Drawer
        title={editingData ? "Edit Product" : "Add Product"}
        open={open}
        onClose={closeDrawer}
      >
        <Form
          className="product-form"
          form={form}
          onFinish={onSubmit}
          initialValues={{
            type: types[0]?.type,
          }}
          layout="vertical"
        >
          <Form.Item
            name="name"
            label="Name"
            rules={[
              {
                required: true,
                message: "Iltimos mahsulot nomini kiriting!",
              },
            ]}
          >
            <Input placeholder="Mahsulot nomi" />
          </Form.Item>
          <Form.Item
            name="image"
            label="Image(URL)"
            rules={[
              {
                required: true,
                message: "Iltimos mahsulot rasmini kiriting!",
              },
            ]}
          >
            <Input
              inputMode="url"
              type="url"
              placeholder="Rasm (URL) kiriting"
            />
          </Form.Item>
          <Form.Item
            name="price"
            label="Price"
            rules={[
              {
                required: true,
                message: "Iltimos mahsulot narxini kiriting!",
              },
            ]}
          >
            <InputNumber controls={false} placeholder="Narx(₽)" />
          </Form.Item>
          <Form.Item
            name="weight"
            label="Weight"
            rules={[
              {
                required: true,
                message: "Iltimos mahuslot og'riligini kiriting!",
              },
            ]}
          >
            <Input placeholder="Mahsulot og'irligini kiriting (г)" />
          </Form.Item>
          <Form.Item
            name="type"
            label="Product type"
            rules={[
              {
                required: true,
                message: "Iltimos mahuslot turini tanlang!",
              },
            ]}
          >
            <Select
              options={types.map((item) => ({
                value: item.TypeName,
                label: item.type,
              }))}
            ></Select>
          </Form.Item>
          <Form.Item className="btn-form-item">
            <Button
              variant="outlined"
              type="primary"
              className="drawer-btn"
              htmlType="submit"
              loading={loading}
            >
              {editingData ? "Edit" : "Submit"}
            </Button>
          </Form.Item>
        </Form>
      </Drawer>
    </div>
  );
}

export default ProductDrawer;
