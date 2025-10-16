<?php

declare(strict_types=1);

return [
    'imports' => [
        'transitions' => [
            'prospect' => ['devis'],
            'devis' => ['achat_confirme', 'prospect'],
            'achat_confirme' => ['booking_transport', 'devis'],
            'booking_transport' => ['documents_douane', 'achat_confirme'],
            'documents_douane' => ['expedition', 'booking_transport'],
            'expedition' => ['arrivee_port'],
            'arrivee_port' => ['dedouanement', 'expedition'],
            'dedouanement' => ['livraison_client', 'arrivee_port'],
            'livraison_client' => ['facturation'],
            'facturation' => ['paiement', 'livraison_client'],
            'paiement' => ['cloture'],
            'cloture' => [],
        ],
    ],
];
