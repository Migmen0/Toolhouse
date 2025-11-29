package com.toolhouse.backend.controller;

import com.toolhouse.backend.dto.ProductStockResponse;
import com.toolhouse.backend.dto.StockUpdateRequest;
import com.toolhouse.backend.service.StockService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/stock")
public class StockController {

    private final StockService stockService;

    public StockController(StockService stockService) {
        this.stockService = stockService;
    }

    // 📋 Ver stock de todos los productos (ADMIN)
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public List<ProductStockResponse> getAllStock() {
        return stockService.getAllStock();
    }

    // 📋 Ver stock de un producto (USER o ADMIN)
    @GetMapping("/{productId}")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public ProductStockResponse getStock(@PathVariable Long productId) {
        return stockService.getStock(productId);
    }

    // ✍️ Actualizar stock manualmente (solo admin)
    @PutMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ProductStockResponse updateStock(@RequestBody StockUpdateRequest request) {
        return stockService.updateStock(request);
    }
}
