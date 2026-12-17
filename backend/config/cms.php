<?php

return [
    /*
     * Where the Next.js site lives. Used for two things: the CORS allow-list
     * (see config/cors.php) and resolving /images/... paths so the admin can
     * preview photography the site hosts rather than the CMS.
     */
    'frontend_url' => env('FRONTEND_URL', 'http://localhost:3000'),
];
