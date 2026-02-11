package com.parisboutique.backend;

import com.parisboutique.backend.models.Product;
import com.parisboutique.backend.repositories.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

        private final ProductRepository productRepository;

        public DataSeeder(ProductRepository productRepository) {
                this.productRepository = productRepository;
        }

        @Override
        public void run(String... args) throws Exception {
                // CLEANUP: Remove old mock data so new Unsplash images appear
                productRepository.deleteAll();

                if (productRepository.count() == 0) {
                        List<Product> products = Arrays.asList(
                                        createProduct("Vestido Floral Verano", "Vestido ligero con estampado floral.",
                                                        120000.0, "Vestidos",
                                                        "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800&auto=format&fit=crop"),

                                        createProduct("Blusa Elegante Seda", "Blusa blanca de seda, corte moderno.",
                                                        85000.0, "Blusas",
                                                        "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?q=80&w=800&auto=format&fit=crop"),

                                        createProduct("Jeans High Waist", "Jeans de tiro alto, ajuste perfecto.",
                                                        150000.0, "Jeans",
                                                        "https://images.unsplash.com/photo-1541099641215-be27e468db0d?q=80&w=800&auto=format&fit=crop"),

                                        createProduct("Chaqueta Denim Oversized", "Chaqueta de jean estilo vintage.",
                                                        210000.0, "Chaquetas",
                                                        "https://images.unsplash.com/photo-1525457136159-8878648a7ad0?q=80&w=800&auto=format&fit=crop"),

                                        createProduct("Falda Plisada Maxi", "Falda larga plisada color rosa.", 135000.0,
                                                        "Faldas",
                                                        "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=800&auto=format&fit=crop"),

                                        createProduct("Crop Top Deportivo", "Ideal para un look casual en Jamundí.",
                                                        45000.0, "Tops",
                                                        "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop"),

                                        createProduct("Enterizo Negro Noche", "Elegancia total para eventos.", 180000.0,
                                                        "Enterizos",
                                                        "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop"),

                                        createProduct("Shorts Lino Beige", "Frescura y comodidad.", 75000.0, "Shorts",
                                                        "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=800&auto=format&fit=crop"));

                        productRepository.saveAll(products);
                        System.out.println("Catálogo inicial cargado en MongoDB!");
                }
        }

        private Product createProduct(String name, String desc, Double price, String cat, String img) {
                Product p = new Product();
                p.setName(name);
                p.setDescription(desc);
                p.setPrice(price);
                p.setCategory(cat);
                p.setImageUrl(img);
                p.setSizes(Arrays.asList("XS", "S", "M", "L"));
                p.setStock(10);
                return p;
        }
}
