package com.toolhouse.backend.service;

import com.toolhouse.backend.dto.ProductStockResponse;
import com.toolhouse.backend.dto.StockUpdateRequest;
import com.toolhouse.backend.model.Product;
import com.toolhouse.backend.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class StockService {

    private final ProductRepository productRepository;

    public StockService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    // 📋 Obtener stock de todos los productos
    public List<ProductStockResponse> getAllStock() {
        return productRepository.findAll().stream()
                .map(p -> new ProductStockResponse(p.getId(), p.getName(), p.getStock()))
                .collect(Collectors.toList());
    }

    // 📋 Obtener stock de un producto
    public ProductStockResponse getStock(Long productId) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));
        return new ProductStockResponse(product.getId(), product.getName(), product.getStock());
    }

    // ✍️ Actualizar stock (solo admin)
    public ProductStockResponse updateStock(StockUpdateRequest request) {
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

        product.setStock(request.getQuantity());
        productRepository.save(product);

        return new ProductStockResponse(product.getId(), product.getName(), product.getStock());
    }

    // ➖ Reducir stock (cuando se hace un pedido)
    public void reduceStock(Long productId, int quantity) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

        if (product.getStock() < quantity) {
            throw new RuntimeException("Stock insuficiente para el producto: " + product.getName());
        }

        product.setStock(product.getStock() - quantity);
        productRepository.save(product);
    }

    // ➕ Aumentar stock (cuando se hace un reembolso/cancelación)
    public void increaseStock(Long productId, int quantity) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

        product.setStock(product.getStock() + quantity);
        productRepository.save(product);
    }
}
