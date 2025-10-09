import { Button, Drawer, Form, Input, InputNumber, Select } from "antd";
import React, { useEffect, useState } from "react";
import { API } from "../../API";
import { urls } from "../../constants/urls";

function ShopDrawer({
  open,
  editingData,
  setEditingData,
  getProducts,
  onClose,
}) {
  const [form] = Form.useForm();

  const [types, setTypes] = useState([]);
  const [loading, setLoading] = useState(false);

  const closeDrawer = () => {
    onClose();
    form.resetFields();
    setEditingData(null);
  };

  const getLocalTypes = () => {
    API.get(urls.types.get).then((res) => {
      setTypes(res.data);
    });
  };

  useEffect(() => {
    getLocalTypes();
  }, []);

  const addShop = (data) => {
    try {
      setLoading(true);

      const newShop = { ...data, types: [], foods: [] };

      API.post(urls.products.post, newShop).then((res) => {
        if (res.status == 200) {
          getProducts();
          closeDrawer();
        }
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const editShop = (data) => {
    try {
      setLoading(true);

      API.patch(urls.products.edit(editingData?.id), data).then((res) => {
        if (res.status == 200) {
          getProducts();
          closeDrawer();
        }
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (data) => {
    editingData === null ? addShop(data) : editShop(data);
  };

  useEffect(() => {
    if (editingData !== null && editingData.id !== null) {
      form.setFieldsValue(editingData);
    }
  }, [editingData]);

  return (
    <div>
      <Drawer
        open={open}
        onClose={closeDrawer}
        title={editingData ? "Edit shop" : "Add shop"}
      >
        <Form
          className="shop-form"
          form={form}
          layout="vertical"
          onFinish={onSubmit}
          initialValues={{ type: types[1]?.type }}
        >
          <Form.Item
            name="name"
            label="Name"
            rules={[
              {
                required: true,
                message: "Iltimos magazin nomini kiriting!",
              },
            ]}
          >
            <Input placeholder="Magazin nomi" />
          </Form.Item>
          <Form.Item
            name="image"
            label="Image(URL)"
            rules={[
              {
                required: true,
                message: "Iltimos magazin rasmini kiriting!",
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
            name="rate"
            label="Rate"
            rules={[
              {
                required: true,
                message: "Iltimos kiriting!",
              },
            ]}
          >
            <InputNumber
              controls={false}
              inputMode="numeric"
              placeholder="Daraja kiriting"
            />
          </Form.Item>
          <Form.Item
            name="time"
            label="Time"
            rules={[
              {
                required: true,
                message: "Iltimos yetkazish vaqtini kiriting!",
              },
            ]}
          >
            <Input
              inputMode="numeric"
              placeholder="Yektazish vaqti (00 - 00)"
            />
          </Form.Item>
          <Form.Item
            name="type"
            label="Type"
            rules={[
              {
                required: true,
                message: "Iltimos magazin turini tanlang!",
              },
            ]}
          >
            <Select
              options={types
                ?.filter((item) => item.type !== "hammasi")
                .map((i) => ({
                  value: i.type,
                  label: i.TypeName,
                }))}
            ></Select>
          </Form.Item>
          <Form.Item className="btn-form-item">
            <Button
              className="drawer-btn"
              variant="outlined"
              type="primary"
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

export default ShopDrawer;
