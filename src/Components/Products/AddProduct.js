import React from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { AddProduct } from "../../features/productSlice";


export default function AddNewProduct() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector((state) => {
    return state.auth;
  });
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [storage, setStorage] = useState("");
  const [color, setColor] = useState("");
  const [screen, setScreen] = useState("");
  const [camera, setCamera] = useState("");
  const [battery, setBattery] = useState("");
  const [os, setOs] = useState("");
  const [cpu, setCpu] = useState("");
  const [ram, setRam] = useState("");

  const handleRegister = async () => {
    const result = await dispatch(
      AddProduct({
        brand,
        model,
        title,
        description,
        price,
        quantity,
        storage,
        color,
        screen,
        camera,
        battery,
        os,
        cpu,
        ram,
      }),
    );
  };

  return (
    <div className="form">
      <h1>Добавление продукта</h1>
      <label>Бренд</label>
      <input
        placeholder="Бренд"
        value={brand}
        onChange={(e) => setBrand(e.target.value)}
      />
      <label>Модель</label>
      <input
        placeholder="Модель"
        value={model}
        onChange={(e) => setModel(e.target.value)}
      />
      <label>Название</label>
      <input
        placeholder="Название"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <label>Описание</label>
      <input
        placeholder="Описание"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <label>Цена</label>
      <input
        placeholder="Цена"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <label>Количество</label>
      <input
        placeholder="Количество"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />
      <label>Память</label>
      <input
        placeholder="Память"
        value={storage}
        onChange={(e) => setStorage(e.target.value)}
      />
      <label>Цвет</label>
      <input
        placeholder="Цвет"
        value={color}
        onChange={(e) => setColor(e.target.value)}
      />
      <label>Экран</label>
      <input
        placeholder="Экран"
        value={screen}
        onChange={(e) => setScreen(e.target.value)}
      />
      <label>Камера</label>
      <input
        placeholder="Камера"
        value={camera}
        onChange={(e) => setCamera(e.target.value)}
      />
      <label>Батарея</label>
      <input
        placeholder="Батарея"
        value={battery}
        onChange={(e) => setBattery(e.target.value)}
      />
      <label>ОС</label>
      <input
        placeholder="ОС"
        value={os}
        onChange={(e) => setOs(e.target.value)}
      />
      <label>Процессор</label>
      <input
        placeholder="Процессор"
        value={cpu}
        onChange={(e) => setCpu(e.target.value)}
      />
      <label>Оперативная память</label>
      <input
        placeholder="Оперативная память"
        value={ram}
        onChange={(e) => setRam(e.target.value)}
      />
      
      {error && <p>{error}</p>}
      <button disabled={loading} onClick={() => handleRegister()}>
        {loading ? "Загрузка..." : "Добавить продукт"}
      </button>
    </div>
  );
}

