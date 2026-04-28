const formatCurrency = (price: number | string) =>
    Number(price).toLocaleString("es-MX", {
        style: "currency",
        currency: "MXN",
    });

export { formatCurrency };
