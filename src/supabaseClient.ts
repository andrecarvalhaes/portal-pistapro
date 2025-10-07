/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://hlilbxfhqbycwvsxpyxr.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhsaWxieGZocWJ5Y3d2c3hweXhyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY5MDU0ODgsImV4cCI6MjA3MjQ4MTQ4OH0.DoVYP8yAetXvaYL55IFThg1asrLU3fBIQTQFL-9kdW8';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Admin client and service_role_key have been removed for security.
// All admin operations must be handled by a secure backend API endpoint.
