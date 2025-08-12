<?php
// Path to the original file
$templateFile = __DIR__ . '/social-media-marketing-copy-22.php';

// Map of filename => replacement text
$pages = [
    // Digital Intelligence
    'web-channel-call-tracking.php' => 'Web Channel Call Tracking',
    'seo-reporting-forecsting.php' => 'SEO Reporting & Forecasting',
    'channel-attribution-forcasting.php' => 'Channel Attribution & Forecasting',
    'digital-marketing-competitor-analysis.php' => 'Digital Marketing Competitor Analysis',
    'revenue-operations.php' => 'Revenue Operations',

    // Conversion
    'conversion-rate-optimization.php' => 'Conversion Rate Optimization',
    'user-experience-testing.php' => 'User Experience Testing',
    'landing-pages-funnels.php' => 'Landing Pages & Funnels',
    'online-review-acceleration.php' => 'Online Review Acceleration',
    'channel-partners-sales-pipeline-management.php' => 'Channel Partner Sales Pipeline Management',
    'website-personalization.php' => 'Website Personalization',

    // Marketing Automation
    'account-based-marketing-services.php' => 'Account-Based Marketing Services',
    'lead-nurture-email-marketing.php' => 'Lead Nurture Email Marketing',
    'email-marketing-management.php' => 'Email Marketing Management',
    'microsoft-dynamics-marketing-automation.php' => 'Microsoft Dynamics Marketing Automation',
    'employment-recruiting-marketing.php' => 'Employment & Recruiting Marketing',

    // Commerce Platforms
    'seo-for-amazon.php' => 'SEO for Amazon',
    'shopify-optimization-services.php' => 'Shopify Optimization Services',
    'facebook-marketplace-for-business.php' => 'Facebook Marketplace for Business',
    'influencer-marketing-services.php' => 'Influencer Marketing Services'
];

// Check if template exists
if (!file_exists($templateFile)) {
    exit("Template file not found: $templateFile\n");
}

// Read the content of the template
$templateContent = file_get_contents($templateFile);

foreach ($pages as $filename => $serviceName) {
    // Replace ONLY the 'Digital Marketing' portion in the H1
    $newContent = preg_replace(
        '/(The Award-Winning )Digital Marketing( Agency)/',
        '$1' . $serviceName . '$2',
        $templateContent,
        1 // only first match
    );

    // Save as new file
    $targetPath = __DIR__ . '/' . $filename;
    file_put_contents($targetPath, $newContent);
    echo "Created: $targetPath\n";
}

echo "All files generated successfully.\n";
