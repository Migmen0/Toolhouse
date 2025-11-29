package com.toolhouse.backend.service;


import com.toolhouse.backend.model.Category;
import com.toolhouse.backend.model.Product;
import com.toolhouse.backend.repository.CategoryRepository;
import com.toolhouse.backend.repository.ProductRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;


import java.io.IOException;
import java.math.BigDecimal;
import java.nio.file.*;


@Service
public class ProductService {


    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final Path uploadDir = Paths.get("uploads/products");


    public ProductService(ProductRepository productRepository,
                          CategoryRepository categoryRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;


        try {
            Files.createDirectories(uploadDir);
        } catch (IOException e) {
            throw new RuntimeException("❌ No se pudo crear la carpeta de uploads", e);
        }
    }


    public Page<Product> getAll(Pageable pageable) {
        return productRepository.findAll(pageable);
    }


    public Product getById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado con id: " + id));
    }


    public Product create(Product product) {
        attachCategory(product);
        return productRepository.save(product);
    }


    public Product update(Long id, Product updated) {
        Product existing = getById(id);
        existing.setSku(updated.getSku());
        existing.setName(updated.getName());
        existing.setDescription(updated.getDescription());
        existing.setPrice(updated.getPrice());
        existing.setStock(updated.getStock());
        attachCategory(updated);
        return productRepository.save(existing);
    }


    public void delete(Long id) {
        productRepository.deleteById(id);
    }


    public Page<Product> search(String name, String category, Double minPrice, Double maxPrice, Pageable pageable) {
        if (name != null && !name.isEmpty()) {
            return productRepository.findByNameContainingIgnoreCase(name, pageable);
        } else if (category != null && !category.isEmpty()) {
            return productRepository.findByCategory_NameIgnoreCase(category, pageable);
        } else if (minPrice != null && maxPrice != null) {
            return productRepository.findByPriceBetween(
                    BigDecimal.valueOf(minPrice),
                    BigDecimal.valueOf(maxPrice),
                    pageable
            );
        }
        return productRepository.findAll(pageable);
    }


    public Product updateStock(Long productId, Integer newStock) {
        Product product = getById(productId);
        product.setStock(newStock);
        return productRepository.save(product);
    }


    // ✅ Crear con imagen (WEBP permitido)
    public Product createWithImage(Product product, MultipartFile image) {
        try {
            attachCategory(product);


            if (image != null && !image.isEmpty()) {
                String originalName = image.getOriginalFilename();
                if (originalName == null || !originalName.matches(".*\\.(png|jpg|jpeg|webp)$")) {
                    throw new RuntimeException("Formato de imagen no permitido. Solo PNG, JPG, JPEG o WEBP.");
                }


                String fileName = System.currentTimeMillis() + "_" + originalName;
                Path filePath = uploadDir.resolve(fileName);
                Files.copy(image.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
                product.setImageUrl("/uploads/products/" + fileName);
            }


            return productRepository.save(product);


        } catch (IOException e) {
            throw new RuntimeException("❌ Error al subir la imagen: " + e.getMessage(), e);
        }
    }


    private void attachCategory(Product product) {
        if (product.getCategory() != null && product.getCategory().getId() != null) {
            Category category = categoryRepository.findById(product.getCategory().getId())
                    .orElseThrow(() -> new RuntimeException("Categoría no encontrada con id: " + product.getCategory().getId()));
            product.setCategory(category);
        } else {
            throw new RuntimeException("Debe especificar una categoría válida.");
        }
    }
}




