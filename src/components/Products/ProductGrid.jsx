import "./ProductGrid.css";

const ProductGrid = ({ products, renderItem, className = "" }) => {
	return (
		<div className={`product-grid ${className}`.trim()}>
			{products.map((product, index) => renderItem(product, index))}
		</div>
	);
};

export default ProductGrid;
