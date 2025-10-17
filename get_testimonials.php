<?php
require_once 'config.php';

try {
    $pdo = getDBConnection();
    
    $stmt = $pdo->prepare("SELECT client_name, client_position, company, testimonial_text, rating 
                          FROM testimonials 
                          WHERE status = 'active' 
                          ORDER BY display_order ASC");
    $stmt->execute();
    
    $testimonials = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo json_encode(['success' => true, 'data' => $testimonials]);
    
} catch(PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Failed to fetch testimonials: ' . $e->getMessage()]);
}
?>