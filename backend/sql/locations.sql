-- Generated from the India state/district dataset in sql/india_states_districts.json.
-- Run manually in the PostgreSQL prop_hub database. This removes the old locations table.
DROP TABLE IF EXISTS locations;
DROP TABLE IF EXISTS cities;
DROP TABLE IF EXISTS states;

CREATE TABLE states (id BIGSERIAL PRIMARY KEY, name VARCHAR(100) NOT NULL, code VARCHAR(10) NULL, is_active BOOLEAN NOT NULL DEFAULT TRUE, created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP, CONSTRAINT uq_states_name UNIQUE (name), CONSTRAINT uq_states_code UNIQUE (code));
CREATE TABLE cities (id BIGSERIAL PRIMARY KEY, state_id BIGINT NOT NULL, name VARCHAR(150) NOT NULL, slug VARCHAR(220) NOT NULL, is_active BOOLEAN NOT NULL DEFAULT TRUE, created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP, CONSTRAINT uq_cities_slug UNIQUE (slug), CONSTRAINT fk_cities_state FOREIGN KEY (state_id) REFERENCES states(id) ON DELETE CASCADE);
CREATE INDEX IF NOT EXISTS idx_cities_state_id ON cities(state_id);

INSERT INTO states (name, code) VALUES
('Andhra Pradesh', 'AP'),
('Arunachal Pradesh', 'AR'),
('Assam', 'AS'),
('Bihar', 'BR'),
('Chhattisgarh', 'CG'),
('Goa', 'GA'),
('Gujarat', 'GJ'),
('Haryana', 'HR'),
('Himachal Pradesh', 'HP'),
('Jharkhand', 'JH'),
('Karnataka', 'KA'),
('Kerala', 'KL'),
('Madhya Pradesh', 'MP'),
('Maharashtra', 'MH'),
('Manipur', 'MN'),
('Meghalaya', 'ML'),
('Mizoram', 'MZ'),
('Nagaland', 'NL'),
('Odisha', 'OD'),
('Punjab', 'PB'),
('Rajasthan', 'RJ'),
('Sikkim', 'SK'),
('Tamil Nadu', 'TN'),
('Telangana', 'TS'),
('Tripura', 'TR'),
('Uttar Pradesh', 'UP'),
('Uttarakhand', 'UK'),
('West Bengal', 'WB'),
('Andaman and Nicobar Islands', 'AN'),
('Chandigarh', 'CH'),
('Dadra and Nagar Haveli and Daman and Diu', 'DD'),
('Jammu and Kashmir', 'JK'),
('Ladakh', 'LA'),
('Lakshadweep', 'LD'),
('Delhi', 'DL'),
('Puducherry', 'PY');

INSERT INTO cities (state_id, name, slug) SELECT states.id, source.name, source.slug FROM states JOIN (
SELECT 'Andhra Pradesh' AS state_name, 'Alluri Sitharama Raju' AS name, 'andhra-pradesh-alluri-sitharama-raju' AS slug UNION ALL
SELECT 'Andhra Pradesh' AS state_name, 'Anakapalli' AS name, 'andhra-pradesh-anakapalli' AS slug UNION ALL
SELECT 'Andhra Pradesh' AS state_name, 'Ananthapuramu' AS name, 'andhra-pradesh-ananthapuramu' AS slug UNION ALL
SELECT 'Andhra Pradesh' AS state_name, 'Annamayya' AS name, 'andhra-pradesh-annamayya' AS slug UNION ALL
SELECT 'Andhra Pradesh' AS state_name, 'Bapatla' AS name, 'andhra-pradesh-bapatla' AS slug UNION ALL
SELECT 'Andhra Pradesh' AS state_name, 'Chittoor' AS name, 'andhra-pradesh-chittoor' AS slug UNION ALL
SELECT 'Andhra Pradesh' AS state_name, 'Dr. B.R. Ambedkar Konaseema' AS name, 'andhra-pradesh-dr-b-r-ambedkar-konaseema' AS slug UNION ALL
SELECT 'Andhra Pradesh' AS state_name, 'East Godavari' AS name, 'andhra-pradesh-east-godavari' AS slug UNION ALL
SELECT 'Andhra Pradesh' AS state_name, 'Eluru' AS name, 'andhra-pradesh-eluru' AS slug UNION ALL
SELECT 'Andhra Pradesh' AS state_name, 'Guntur' AS name, 'andhra-pradesh-guntur' AS slug UNION ALL
SELECT 'Andhra Pradesh' AS state_name, 'Kakinada' AS name, 'andhra-pradesh-kakinada' AS slug UNION ALL
SELECT 'Andhra Pradesh' AS state_name, 'Krishna' AS name, 'andhra-pradesh-krishna' AS slug UNION ALL
SELECT 'Andhra Pradesh' AS state_name, 'Kurnool' AS name, 'andhra-pradesh-kurnool' AS slug UNION ALL
SELECT 'Andhra Pradesh' AS state_name, 'Nandyal' AS name, 'andhra-pradesh-nandyal' AS slug UNION ALL
SELECT 'Andhra Pradesh' AS state_name, 'NTR' AS name, 'andhra-pradesh-ntr' AS slug UNION ALL
SELECT 'Andhra Pradesh' AS state_name, 'Palnadu' AS name, 'andhra-pradesh-palnadu' AS slug UNION ALL
SELECT 'Andhra Pradesh' AS state_name, 'Parvathipuram Manyam' AS name, 'andhra-pradesh-parvathipuram-manyam' AS slug UNION ALL
SELECT 'Andhra Pradesh' AS state_name, 'Prakasam' AS name, 'andhra-pradesh-prakasam' AS slug UNION ALL
SELECT 'Andhra Pradesh' AS state_name, 'Srikakulam' AS name, 'andhra-pradesh-srikakulam' AS slug UNION ALL
SELECT 'Andhra Pradesh' AS state_name, 'Sri Potti Sriramulu Nellore' AS name, 'andhra-pradesh-sri-potti-sriramulu-nellore' AS slug UNION ALL
SELECT 'Andhra Pradesh' AS state_name, 'Sri Sathya Sai' AS name, 'andhra-pradesh-sri-sathya-sai' AS slug UNION ALL
SELECT 'Andhra Pradesh' AS state_name, 'Tirupati' AS name, 'andhra-pradesh-tirupati' AS slug UNION ALL
SELECT 'Andhra Pradesh' AS state_name, 'Visakhapatnam' AS name, 'andhra-pradesh-visakhapatnam' AS slug UNION ALL
SELECT 'Andhra Pradesh' AS state_name, 'Vizianagaram' AS name, 'andhra-pradesh-vizianagaram' AS slug UNION ALL
SELECT 'Andhra Pradesh' AS state_name, 'West Godavari' AS name, 'andhra-pradesh-west-godavari' AS slug UNION ALL
SELECT 'Andhra Pradesh' AS state_name, 'YSR' AS name, 'andhra-pradesh-ysr' AS slug UNION ALL
SELECT 'Arunachal Pradesh' AS state_name, 'Anjaw' AS name, 'arunachal-pradesh-anjaw' AS slug UNION ALL
SELECT 'Arunachal Pradesh' AS state_name, 'Changlang' AS name, 'arunachal-pradesh-changlang' AS slug UNION ALL
SELECT 'Arunachal Pradesh' AS state_name, 'East Kameng' AS name, 'arunachal-pradesh-east-kameng' AS slug UNION ALL
SELECT 'Arunachal Pradesh' AS state_name, 'East Siang' AS name, 'arunachal-pradesh-east-siang' AS slug UNION ALL
SELECT 'Arunachal Pradesh' AS state_name, 'Itanagar capital complex' AS name, 'arunachal-pradesh-itanagar-capital-complex' AS slug UNION ALL
SELECT 'Arunachal Pradesh' AS state_name, 'Kamle' AS name, 'arunachal-pradesh-kamle' AS slug UNION ALL
SELECT 'Arunachal Pradesh' AS state_name, 'Kra Daadi' AS name, 'arunachal-pradesh-kra-daadi' AS slug UNION ALL
SELECT 'Arunachal Pradesh' AS state_name, 'Kurung Kumey' AS name, 'arunachal-pradesh-kurung-kumey' AS slug UNION ALL
SELECT 'Arunachal Pradesh' AS state_name, 'Lepa Rada' AS name, 'arunachal-pradesh-lepa-rada' AS slug UNION ALL
SELECT 'Arunachal Pradesh' AS state_name, 'Lohit' AS name, 'arunachal-pradesh-lohit' AS slug UNION ALL
SELECT 'Arunachal Pradesh' AS state_name, 'Longding' AS name, 'arunachal-pradesh-longding' AS slug UNION ALL
SELECT 'Arunachal Pradesh' AS state_name, 'Lower Dibang Valley' AS name, 'arunachal-pradesh-lower-dibang-valley' AS slug UNION ALL
SELECT 'Arunachal Pradesh' AS state_name, 'Lower Siang' AS name, 'arunachal-pradesh-lower-siang' AS slug UNION ALL
SELECT 'Arunachal Pradesh' AS state_name, 'Lower Subansiri' AS name, 'arunachal-pradesh-lower-subansiri' AS slug UNION ALL
SELECT 'Arunachal Pradesh' AS state_name, 'Namsai' AS name, 'arunachal-pradesh-namsai' AS slug UNION ALL
SELECT 'Arunachal Pradesh' AS state_name, 'Pakke-Kessang' AS name, 'arunachal-pradesh-pakke-kessang' AS slug UNION ALL
SELECT 'Arunachal Pradesh' AS state_name, 'Papum Pare' AS name, 'arunachal-pradesh-papum-pare' AS slug UNION ALL
SELECT 'Arunachal Pradesh' AS state_name, 'Shi Yomi' AS name, 'arunachal-pradesh-shi-yomi' AS slug UNION ALL
SELECT 'Arunachal Pradesh' AS state_name, 'Siang' AS name, 'arunachal-pradesh-siang' AS slug UNION ALL
SELECT 'Arunachal Pradesh' AS state_name, 'Tawang' AS name, 'arunachal-pradesh-tawang' AS slug UNION ALL
SELECT 'Arunachal Pradesh' AS state_name, 'Tirap' AS name, 'arunachal-pradesh-tirap' AS slug UNION ALL
SELECT 'Arunachal Pradesh' AS state_name, 'Upper Dibang Valley' AS name, 'arunachal-pradesh-upper-dibang-valley' AS slug UNION ALL
SELECT 'Arunachal Pradesh' AS state_name, 'Upper Siang' AS name, 'arunachal-pradesh-upper-siang' AS slug UNION ALL
SELECT 'Arunachal Pradesh' AS state_name, 'Upper Subansiri' AS name, 'arunachal-pradesh-upper-subansiri' AS slug UNION ALL
SELECT 'Arunachal Pradesh' AS state_name, 'West Kameng' AS name, 'arunachal-pradesh-west-kameng' AS slug UNION ALL
SELECT 'Arunachal Pradesh' AS state_name, 'West Siang' AS name, 'arunachal-pradesh-west-siang' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Baksa' AS name, 'assam-baksa' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Barpeta' AS name, 'assam-barpeta' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Bongaigaon' AS name, 'assam-bongaigaon' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Cachar' AS name, 'assam-cachar' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Charaideo' AS name, 'assam-charaideo' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Chirang' AS name, 'assam-chirang' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Darrang' AS name, 'assam-darrang' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Dhemaji' AS name, 'assam-dhemaji' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Dhubri' AS name, 'assam-dhubri' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Dibrugarh' AS name, 'assam-dibrugarh' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Dima Hasao' AS name, 'assam-dima-hasao' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Goalpara' AS name, 'assam-goalpara' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Golaghat' AS name, 'assam-golaghat' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Hailakandi' AS name, 'assam-hailakandi' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Jorhat' AS name, 'assam-jorhat' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Kamrup' AS name, 'assam-kamrup' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Kamrup Metropolitan' AS name, 'assam-kamrup-metropolitan' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Karbi Anglong' AS name, 'assam-karbi-anglong' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Karimganj' AS name, 'assam-karimganj' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Kokrajhar' AS name, 'assam-kokrajhar' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Lakhimpur' AS name, 'assam-lakhimpur' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Majuli' AS name, 'assam-majuli' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Morigaon' AS name, 'assam-morigaon' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Nagaon' AS name, 'assam-nagaon' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Nalbari' AS name, 'assam-nalbari' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Sivasagar' AS name, 'assam-sivasagar' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Sonitpur' AS name, 'assam-sonitpur' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'South Salmara Mankachar' AS name, 'assam-south-salmara-mankachar' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Tinsukia' AS name, 'assam-tinsukia' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'Udalguri' AS name, 'assam-udalguri' AS slug UNION ALL
SELECT 'Assam' AS state_name, 'West Karbi Anglong' AS name, 'assam-west-karbi-anglong' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Araria' AS name, 'bihar-araria' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Arwal' AS name, 'bihar-arwal' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Aurangabad' AS name, 'bihar-aurangabad' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Banka' AS name, 'bihar-banka' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Begusarai' AS name, 'bihar-begusarai' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Bhagalpur' AS name, 'bihar-bhagalpur' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Bhojpur' AS name, 'bihar-bhojpur' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Buxar' AS name, 'bihar-buxar' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Darbhanga' AS name, 'bihar-darbhanga' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'East Champaran' AS name, 'bihar-east-champaran' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Gaya' AS name, 'bihar-gaya' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Gopalganj' AS name, 'bihar-gopalganj' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Jamui' AS name, 'bihar-jamui' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Jehanabad' AS name, 'bihar-jehanabad' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Kaimur' AS name, 'bihar-kaimur' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Katihar' AS name, 'bihar-katihar' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Khagaria' AS name, 'bihar-khagaria' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Kishanganj' AS name, 'bihar-kishanganj' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Lakhisarai' AS name, 'bihar-lakhisarai' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Madhepura' AS name, 'bihar-madhepura' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Madhubani' AS name, 'bihar-madhubani' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Munger' AS name, 'bihar-munger' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Muzaffarpur' AS name, 'bihar-muzaffarpur' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Nalanda' AS name, 'bihar-nalanda' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Nawada' AS name, 'bihar-nawada' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Patna' AS name, 'bihar-patna' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Purnia' AS name, 'bihar-purnia' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Rohtas' AS name, 'bihar-rohtas' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Saharsa' AS name, 'bihar-saharsa' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Samastipur' AS name, 'bihar-samastipur' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Saran' AS name, 'bihar-saran' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Sheikhpura' AS name, 'bihar-sheikhpura' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Sheohar' AS name, 'bihar-sheohar' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Sitamarhi' AS name, 'bihar-sitamarhi' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Siwan' AS name, 'bihar-siwan' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Supaul' AS name, 'bihar-supaul' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'Vaishali' AS name, 'bihar-vaishali' AS slug UNION ALL
SELECT 'Bihar' AS state_name, 'West Champaran' AS name, 'bihar-west-champaran' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Balod' AS name, 'chhattisgarh-balod' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Baloda Bazar' AS name, 'chhattisgarh-baloda-bazar' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Balrampur-Ramanujganj' AS name, 'chhattisgarh-balrampur-ramanujganj' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Bastar' AS name, 'chhattisgarh-bastar' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Bemetara' AS name, 'chhattisgarh-bemetara' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Bijapur' AS name, 'chhattisgarh-bijapur' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Bilaspur' AS name, 'chhattisgarh-bilaspur' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Dantewada' AS name, 'chhattisgarh-dantewada' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Dhamtari' AS name, 'chhattisgarh-dhamtari' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Durg' AS name, 'chhattisgarh-durg' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Gariaband' AS name, 'chhattisgarh-gariaband' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Gaurela-Pendra-Marwahi' AS name, 'chhattisgarh-gaurela-pendra-marwahi' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Janjgir-Champa' AS name, 'chhattisgarh-janjgir-champa' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Jashpur' AS name, 'chhattisgarh-jashpur' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Kabirdham' AS name, 'chhattisgarh-kabirdham' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Kanker' AS name, 'chhattisgarh-kanker' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Khairagarh-Chhuikhadan-Gandai' AS name, 'chhattisgarh-khairagarh-chhuikhadan-gandai' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Kondagaon' AS name, 'chhattisgarh-kondagaon' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Korba' AS name, 'chhattisgarh-korba' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Korea' AS name, 'chhattisgarh-korea' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Mahasamund' AS name, 'chhattisgarh-mahasamund' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Manendragarh-Chirmiri-Bharatpur' AS name, 'chhattisgarh-manendragarh-chirmiri-bharatpur' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Mohla-Manpur-Ambagarh Chowki' AS name, 'chhattisgarh-mohla-manpur-ambagarh-chowki' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Mungeli' AS name, 'chhattisgarh-mungeli' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Narayanpur' AS name, 'chhattisgarh-narayanpur' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Raigarh' AS name, 'chhattisgarh-raigarh' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Raipur' AS name, 'chhattisgarh-raipur' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Rajnandgaon' AS name, 'chhattisgarh-rajnandgaon' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Sarangarh-Bilaigarh' AS name, 'chhattisgarh-sarangarh-bilaigarh' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Shakti' AS name, 'chhattisgarh-shakti' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Sukma' AS name, 'chhattisgarh-sukma' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Surajpur' AS name, 'chhattisgarh-surajpur' AS slug UNION ALL
SELECT 'Chhattisgarh' AS state_name, 'Surguja' AS name, 'chhattisgarh-surguja' AS slug UNION ALL
SELECT 'Goa' AS state_name, 'North Goa' AS name, 'goa-north-goa' AS slug UNION ALL
SELECT 'Goa' AS state_name, 'South Goa' AS name, 'goa-south-goa' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Ahmedabad' AS name, 'gujarat-ahmedabad' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Amreli' AS name, 'gujarat-amreli' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Anand' AS name, 'gujarat-anand' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Aravalli' AS name, 'gujarat-aravalli' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Banaskantha' AS name, 'gujarat-banaskantha' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Bharuch' AS name, 'gujarat-bharuch' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Bhavnagar' AS name, 'gujarat-bhavnagar' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Botad' AS name, 'gujarat-botad' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Chhota Udaipur' AS name, 'gujarat-chhota-udaipur' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Dahod' AS name, 'gujarat-dahod' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Dang' AS name, 'gujarat-dang' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Devbhumi Dwarka' AS name, 'gujarat-devbhumi-dwarka' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Gandhinagar' AS name, 'gujarat-gandhinagar' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Gir Somnath' AS name, 'gujarat-gir-somnath' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Jamnagar' AS name, 'gujarat-jamnagar' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Junagadh' AS name, 'gujarat-junagadh' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Kheda' AS name, 'gujarat-kheda' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Kutch' AS name, 'gujarat-kutch' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Mahisagar' AS name, 'gujarat-mahisagar' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Mehsana' AS name, 'gujarat-mehsana' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Morbi' AS name, 'gujarat-morbi' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Narmada' AS name, 'gujarat-narmada' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Navsari' AS name, 'gujarat-navsari' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Panchmahal' AS name, 'gujarat-panchmahal' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Patan' AS name, 'gujarat-patan' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Porbandar' AS name, 'gujarat-porbandar' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Rajkot' AS name, 'gujarat-rajkot' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Sabarkantha' AS name, 'gujarat-sabarkantha' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Surat' AS name, 'gujarat-surat' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Surendranagar' AS name, 'gujarat-surendranagar' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Tapi' AS name, 'gujarat-tapi' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Vadodara' AS name, 'gujarat-vadodara' AS slug UNION ALL
SELECT 'Gujarat' AS state_name, 'Valsad' AS name, 'gujarat-valsad' AS slug UNION ALL
SELECT 'Haryana' AS state_name, 'Ambala' AS name, 'haryana-ambala' AS slug UNION ALL
SELECT 'Haryana' AS state_name, 'Bhiwani' AS name, 'haryana-bhiwani' AS slug UNION ALL
SELECT 'Haryana' AS state_name, 'Charkhi Dadri' AS name, 'haryana-charkhi-dadri' AS slug UNION ALL
SELECT 'Haryana' AS state_name, 'Faridabad' AS name, 'haryana-faridabad' AS slug UNION ALL
SELECT 'Haryana' AS state_name, 'Fatehabad' AS name, 'haryana-fatehabad' AS slug UNION ALL
SELECT 'Haryana' AS state_name, 'Gurugram' AS name, 'haryana-gurugram' AS slug UNION ALL
SELECT 'Haryana' AS state_name, 'Hisar' AS name, 'haryana-hisar' AS slug UNION ALL
SELECT 'Haryana' AS state_name, 'Jhajjar' AS name, 'haryana-jhajjar' AS slug UNION ALL
SELECT 'Haryana' AS state_name, 'Jind' AS name, 'haryana-jind' AS slug UNION ALL
SELECT 'Haryana' AS state_name, 'Kaithal' AS name, 'haryana-kaithal' AS slug UNION ALL
SELECT 'Haryana' AS state_name, 'Karnal' AS name, 'haryana-karnal' AS slug UNION ALL
SELECT 'Haryana' AS state_name, 'Kurukshetra' AS name, 'haryana-kurukshetra' AS slug UNION ALL
SELECT 'Haryana' AS state_name, 'Mahendragarh' AS name, 'haryana-mahendragarh' AS slug UNION ALL
SELECT 'Haryana' AS state_name, 'Nuh' AS name, 'haryana-nuh' AS slug UNION ALL
SELECT 'Haryana' AS state_name, 'Palwal' AS name, 'haryana-palwal' AS slug UNION ALL
SELECT 'Haryana' AS state_name, 'Panchkula' AS name, 'haryana-panchkula' AS slug UNION ALL
SELECT 'Haryana' AS state_name, 'Panipat' AS name, 'haryana-panipat' AS slug UNION ALL
SELECT 'Haryana' AS state_name, 'Rewari' AS name, 'haryana-rewari' AS slug UNION ALL
SELECT 'Haryana' AS state_name, 'Rohtak' AS name, 'haryana-rohtak' AS slug UNION ALL
SELECT 'Haryana' AS state_name, 'Sirsa' AS name, 'haryana-sirsa' AS slug UNION ALL
SELECT 'Haryana' AS state_name, 'Sonipat' AS name, 'haryana-sonipat' AS slug UNION ALL
SELECT 'Haryana' AS state_name, 'Yamunanagar' AS name, 'haryana-yamunanagar' AS slug UNION ALL
SELECT 'Himachal Pradesh' AS state_name, 'Bilaspur' AS name, 'himachal-pradesh-bilaspur' AS slug UNION ALL
SELECT 'Himachal Pradesh' AS state_name, 'Chamba' AS name, 'himachal-pradesh-chamba' AS slug UNION ALL
SELECT 'Himachal Pradesh' AS state_name, 'Hamirpur' AS name, 'himachal-pradesh-hamirpur' AS slug UNION ALL
SELECT 'Himachal Pradesh' AS state_name, 'Kangra' AS name, 'himachal-pradesh-kangra' AS slug UNION ALL
SELECT 'Himachal Pradesh' AS state_name, 'Kinnaur' AS name, 'himachal-pradesh-kinnaur' AS slug UNION ALL
SELECT 'Himachal Pradesh' AS state_name, 'Kullu' AS name, 'himachal-pradesh-kullu' AS slug UNION ALL
SELECT 'Himachal Pradesh' AS state_name, 'Lahaul and Spiti' AS name, 'himachal-pradesh-lahaul-and-spiti' AS slug UNION ALL
SELECT 'Himachal Pradesh' AS state_name, 'Mandi' AS name, 'himachal-pradesh-mandi' AS slug UNION ALL
SELECT 'Himachal Pradesh' AS state_name, 'Shimla' AS name, 'himachal-pradesh-shimla' AS slug UNION ALL
SELECT 'Himachal Pradesh' AS state_name, 'Sirmaur' AS name, 'himachal-pradesh-sirmaur' AS slug UNION ALL
SELECT 'Himachal Pradesh' AS state_name, 'Solan' AS name, 'himachal-pradesh-solan' AS slug UNION ALL
SELECT 'Himachal Pradesh' AS state_name, 'Una' AS name, 'himachal-pradesh-una' AS slug UNION ALL
SELECT 'Jharkhand' AS state_name, 'Bokaro' AS name, 'jharkhand-bokaro' AS slug UNION ALL
SELECT 'Jharkhand' AS state_name, 'Chatra' AS name, 'jharkhand-chatra' AS slug UNION ALL
SELECT 'Jharkhand' AS state_name, 'Deoghar' AS name, 'jharkhand-deoghar' AS slug UNION ALL
SELECT 'Jharkhand' AS state_name, 'Dhanbad' AS name, 'jharkhand-dhanbad' AS slug UNION ALL
SELECT 'Jharkhand' AS state_name, 'Dumka' AS name, 'jharkhand-dumka' AS slug UNION ALL
SELECT 'Jharkhand' AS state_name, 'East Singhbhum' AS name, 'jharkhand-east-singhbhum' AS slug UNION ALL
SELECT 'Jharkhand' AS state_name, 'Garhwa' AS name, 'jharkhand-garhwa' AS slug UNION ALL
SELECT 'Jharkhand' AS state_name, 'Giridih' AS name, 'jharkhand-giridih' AS slug UNION ALL
SELECT 'Jharkhand' AS state_name, 'Godda' AS name, 'jharkhand-godda' AS slug UNION ALL
SELECT 'Jharkhand' AS state_name, 'Gumla' AS name, 'jharkhand-gumla' AS slug UNION ALL
SELECT 'Jharkhand' AS state_name, 'Hazaribag' AS name, 'jharkhand-hazaribag' AS slug UNION ALL
SELECT 'Jharkhand' AS state_name, 'Jamtara' AS name, 'jharkhand-jamtara' AS slug UNION ALL
SELECT 'Jharkhand' AS state_name, 'Khunti' AS name, 'jharkhand-khunti' AS slug UNION ALL
SELECT 'Jharkhand' AS state_name, 'Koderma' AS name, 'jharkhand-koderma' AS slug UNION ALL
SELECT 'Jharkhand' AS state_name, 'Latehar' AS name, 'jharkhand-latehar' AS slug UNION ALL
SELECT 'Jharkhand' AS state_name, 'Lohardaga' AS name, 'jharkhand-lohardaga' AS slug UNION ALL
SELECT 'Jharkhand' AS state_name, 'Pakur' AS name, 'jharkhand-pakur' AS slug UNION ALL
SELECT 'Jharkhand' AS state_name, 'Palamu' AS name, 'jharkhand-palamu' AS slug UNION ALL
SELECT 'Jharkhand' AS state_name, 'Ramgarh' AS name, 'jharkhand-ramgarh' AS slug UNION ALL
SELECT 'Jharkhand' AS state_name, 'Ranchi' AS name, 'jharkhand-ranchi' AS slug UNION ALL
SELECT 'Jharkhand' AS state_name, 'Sahibganj' AS name, 'jharkhand-sahibganj' AS slug UNION ALL
SELECT 'Jharkhand' AS state_name, 'Seraikela-Kharsawan' AS name, 'jharkhand-seraikela-kharsawan' AS slug UNION ALL
SELECT 'Jharkhand' AS state_name, 'Simdega' AS name, 'jharkhand-simdega' AS slug UNION ALL
SELECT 'Jharkhand' AS state_name, 'West Singhbhum' AS name, 'jharkhand-west-singhbhum' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Bagalakote' AS name, 'karnataka-bagalakote' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Ballari' AS name, 'karnataka-ballari' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Belagavi' AS name, 'karnataka-belagavi' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Bengaluru Rural' AS name, 'karnataka-bengaluru-rural' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Bengaluru Urban' AS name, 'karnataka-bengaluru-urban' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Bidar' AS name, 'karnataka-bidar' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Chamarajanagara' AS name, 'karnataka-chamarajanagara' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Chikkaballapura' AS name, 'karnataka-chikkaballapura' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Chikkamagaluru' AS name, 'karnataka-chikkamagaluru' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Chitradurga' AS name, 'karnataka-chitradurga' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Dakshina Kannada' AS name, 'karnataka-dakshina-kannada' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Davanagere' AS name, 'karnataka-davanagere' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Dharwada' AS name, 'karnataka-dharwada' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Gadaga' AS name, 'karnataka-gadaga' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Kalaburagi' AS name, 'karnataka-kalaburagi' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Hassan' AS name, 'karnataka-hassan' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Haveri' AS name, 'karnataka-haveri' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Kodagu' AS name, 'karnataka-kodagu' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Kolar' AS name, 'karnataka-kolar' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Koppala' AS name, 'karnataka-koppala' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Mandya' AS name, 'karnataka-mandya' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Mysuru' AS name, 'karnataka-mysuru' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Raichuru' AS name, 'karnataka-raichuru' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Ramanagara' AS name, 'karnataka-ramanagara' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Shivamogga' AS name, 'karnataka-shivamogga' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Tumakuru' AS name, 'karnataka-tumakuru' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Udupi' AS name, 'karnataka-udupi' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Uttara Kannada' AS name, 'karnataka-uttara-kannada' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Vijayanagara' AS name, 'karnataka-vijayanagara' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Vijayapura' AS name, 'karnataka-vijayapura' AS slug UNION ALL
SELECT 'Karnataka' AS state_name, 'Yadgiri' AS name, 'karnataka-yadgiri' AS slug UNION ALL
SELECT 'Kerala' AS state_name, 'Alappuzha' AS name, 'kerala-alappuzha' AS slug UNION ALL
SELECT 'Kerala' AS state_name, 'Ernakulam' AS name, 'kerala-ernakulam' AS slug UNION ALL
SELECT 'Kerala' AS state_name, 'Idukki' AS name, 'kerala-idukki' AS slug UNION ALL
SELECT 'Kerala' AS state_name, 'Kannur' AS name, 'kerala-kannur' AS slug UNION ALL
SELECT 'Kerala' AS state_name, 'Kasaragod' AS name, 'kerala-kasaragod' AS slug UNION ALL
SELECT 'Kerala' AS state_name, 'Kollam' AS name, 'kerala-kollam' AS slug UNION ALL
SELECT 'Kerala' AS state_name, 'Kottayam' AS name, 'kerala-kottayam' AS slug UNION ALL
SELECT 'Kerala' AS state_name, 'Kozhikode' AS name, 'kerala-kozhikode' AS slug UNION ALL
SELECT 'Kerala' AS state_name, 'Malappuram' AS name, 'kerala-malappuram' AS slug UNION ALL
SELECT 'Kerala' AS state_name, 'Palakkad' AS name, 'kerala-palakkad' AS slug UNION ALL
SELECT 'Kerala' AS state_name, 'Pathanamthitta' AS name, 'kerala-pathanamthitta' AS slug UNION ALL
SELECT 'Kerala' AS state_name, 'Thiruvananthapuram' AS name, 'kerala-thiruvananthapuram' AS slug UNION ALL
SELECT 'Kerala' AS state_name, 'Thrissur' AS name, 'kerala-thrissur' AS slug UNION ALL
SELECT 'Kerala' AS state_name, 'Wayanad' AS name, 'kerala-wayanad' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Agar Malwa' AS name, 'madhya-pradesh-agar-malwa' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Alirajpur' AS name, 'madhya-pradesh-alirajpur' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Anuppur' AS name, 'madhya-pradesh-anuppur' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Ashoknagar' AS name, 'madhya-pradesh-ashoknagar' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Balaghat' AS name, 'madhya-pradesh-balaghat' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Barwani' AS name, 'madhya-pradesh-barwani' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Betul' AS name, 'madhya-pradesh-betul' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Bhind' AS name, 'madhya-pradesh-bhind' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Bhopal' AS name, 'madhya-pradesh-bhopal' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Burhanpur' AS name, 'madhya-pradesh-burhanpur' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Chhatarpur' AS name, 'madhya-pradesh-chhatarpur' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Chhindwara' AS name, 'madhya-pradesh-chhindwara' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Damoh' AS name, 'madhya-pradesh-damoh' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Datia' AS name, 'madhya-pradesh-datia' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Dewas' AS name, 'madhya-pradesh-dewas' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Dhar' AS name, 'madhya-pradesh-dhar' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Dindori' AS name, 'madhya-pradesh-dindori' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Guna' AS name, 'madhya-pradesh-guna' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Gwalior' AS name, 'madhya-pradesh-gwalior' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Harda' AS name, 'madhya-pradesh-harda' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Hoshangabad' AS name, 'madhya-pradesh-hoshangabad' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Indore' AS name, 'madhya-pradesh-indore' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Jabalpur' AS name, 'madhya-pradesh-jabalpur' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Jhabua' AS name, 'madhya-pradesh-jhabua' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Katni' AS name, 'madhya-pradesh-katni' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Khandwa' AS name, 'madhya-pradesh-khandwa' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Khargone' AS name, 'madhya-pradesh-khargone' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Mandla' AS name, 'madhya-pradesh-mandla' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Mandsaur' AS name, 'madhya-pradesh-mandsaur' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Morena' AS name, 'madhya-pradesh-morena' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Narsinghpur' AS name, 'madhya-pradesh-narsinghpur' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Neemuch' AS name, 'madhya-pradesh-neemuch' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Niwari' AS name, 'madhya-pradesh-niwari' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Panna' AS name, 'madhya-pradesh-panna' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Raisen' AS name, 'madhya-pradesh-raisen' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Rajgarh' AS name, 'madhya-pradesh-rajgarh' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Ratlam' AS name, 'madhya-pradesh-ratlam' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Rewa' AS name, 'madhya-pradesh-rewa' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Sagar' AS name, 'madhya-pradesh-sagar' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Satna' AS name, 'madhya-pradesh-satna' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Sehore' AS name, 'madhya-pradesh-sehore' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Seoni' AS name, 'madhya-pradesh-seoni' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Shahdol' AS name, 'madhya-pradesh-shahdol' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Shajapur' AS name, 'madhya-pradesh-shajapur' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Sheopur' AS name, 'madhya-pradesh-sheopur' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Shivpuri' AS name, 'madhya-pradesh-shivpuri' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Sidhi' AS name, 'madhya-pradesh-sidhi' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Singrauli' AS name, 'madhya-pradesh-singrauli' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Tikamgarh' AS name, 'madhya-pradesh-tikamgarh' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Ujjain' AS name, 'madhya-pradesh-ujjain' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Umaria' AS name, 'madhya-pradesh-umaria' AS slug UNION ALL
SELECT 'Madhya Pradesh' AS state_name, 'Vidisha' AS name, 'madhya-pradesh-vidisha' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Ahmednagar' AS name, 'maharashtra-ahmednagar' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Akola' AS name, 'maharashtra-akola' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Amravati' AS name, 'maharashtra-amravati' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Beed' AS name, 'maharashtra-beed' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Bhandara' AS name, 'maharashtra-bhandara' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Buldhana' AS name, 'maharashtra-buldhana' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Chandrapur' AS name, 'maharashtra-chandrapur' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Osmanabad' AS name, 'maharashtra-osmanabad' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Dhule' AS name, 'maharashtra-dhule' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Gadchiroli' AS name, 'maharashtra-gadchiroli' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Gondia' AS name, 'maharashtra-gondia' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Hingoli' AS name, 'maharashtra-hingoli' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Jalgaon' AS name, 'maharashtra-jalgaon' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Jalna' AS name, 'maharashtra-jalna' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Kolhapur' AS name, 'maharashtra-kolhapur' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Latur' AS name, 'maharashtra-latur' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Mumbai City' AS name, 'maharashtra-mumbai-city' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Mumbai Suburban' AS name, 'maharashtra-mumbai-suburban' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Nanded' AS name, 'maharashtra-nanded' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Nandurbar' AS name, 'maharashtra-nandurbar' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Nagpur' AS name, 'maharashtra-nagpur' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Nashik' AS name, 'maharashtra-nashik' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Palghar' AS name, 'maharashtra-palghar' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Parbhani' AS name, 'maharashtra-parbhani' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Pune' AS name, 'maharashtra-pune' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Raigad' AS name, 'maharashtra-raigad' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Ratnagiri' AS name, 'maharashtra-ratnagiri' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Aurangabad' AS name, 'maharashtra-aurangabad' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Sangli' AS name, 'maharashtra-sangli' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Satara' AS name, 'maharashtra-satara' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Sindhudurg' AS name, 'maharashtra-sindhudurg' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Solapur' AS name, 'maharashtra-solapur' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Thane' AS name, 'maharashtra-thane' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Wardha' AS name, 'maharashtra-wardha' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Washim' AS name, 'maharashtra-washim' AS slug UNION ALL
SELECT 'Maharashtra' AS state_name, 'Yavatmal' AS name, 'maharashtra-yavatmal' AS slug UNION ALL
SELECT 'Manipur' AS state_name, 'Bishnupur' AS name, 'manipur-bishnupur' AS slug UNION ALL
SELECT 'Manipur' AS state_name, 'Chandel' AS name, 'manipur-chandel' AS slug UNION ALL
SELECT 'Manipur' AS state_name, 'Churachandpur' AS name, 'manipur-churachandpur' AS slug UNION ALL
SELECT 'Manipur' AS state_name, 'Imphal East' AS name, 'manipur-imphal-east' AS slug UNION ALL
SELECT 'Manipur' AS state_name, 'Imphal West' AS name, 'manipur-imphal-west' AS slug UNION ALL
SELECT 'Manipur' AS state_name, 'Jiribam' AS name, 'manipur-jiribam' AS slug UNION ALL
SELECT 'Manipur' AS state_name, 'Kakching' AS name, 'manipur-kakching' AS slug UNION ALL
SELECT 'Manipur' AS state_name, 'Kamjong' AS name, 'manipur-kamjong' AS slug UNION ALL
SELECT 'Manipur' AS state_name, 'Kangpokpi' AS name, 'manipur-kangpokpi' AS slug UNION ALL
SELECT 'Manipur' AS state_name, 'Noney' AS name, 'manipur-noney' AS slug UNION ALL
SELECT 'Manipur' AS state_name, 'Pherzawl' AS name, 'manipur-pherzawl' AS slug UNION ALL
SELECT 'Manipur' AS state_name, 'Senapati' AS name, 'manipur-senapati' AS slug UNION ALL
SELECT 'Manipur' AS state_name, 'Tamenglong' AS name, 'manipur-tamenglong' AS slug UNION ALL
SELECT 'Manipur' AS state_name, 'Tengnoupal' AS name, 'manipur-tengnoupal' AS slug UNION ALL
SELECT 'Manipur' AS state_name, 'Thoubal' AS name, 'manipur-thoubal' AS slug UNION ALL
SELECT 'Manipur' AS state_name, 'Ukhrul' AS name, 'manipur-ukhrul' AS slug UNION ALL
SELECT 'Meghalaya' AS state_name, 'East Garo Hills' AS name, 'meghalaya-east-garo-hills' AS slug UNION ALL
SELECT 'Meghalaya' AS state_name, 'East Khasi Hills' AS name, 'meghalaya-east-khasi-hills' AS slug UNION ALL
SELECT 'Meghalaya' AS state_name, 'East Jaintia Hills' AS name, 'meghalaya-east-jaintia-hills' AS slug UNION ALL
SELECT 'Meghalaya' AS state_name, 'Eastern West Khasi Hills' AS name, 'meghalaya-eastern-west-khasi-hills' AS slug UNION ALL
SELECT 'Meghalaya' AS state_name, 'North Garo Hills' AS name, 'meghalaya-north-garo-hills' AS slug UNION ALL
SELECT 'Meghalaya' AS state_name, 'Ri Bhoi' AS name, 'meghalaya-ri-bhoi' AS slug UNION ALL
SELECT 'Meghalaya' AS state_name, 'South Garo Hills' AS name, 'meghalaya-south-garo-hills' AS slug UNION ALL
SELECT 'Meghalaya' AS state_name, 'South West Garo Hills' AS name, 'meghalaya-south-west-garo-hills' AS slug UNION ALL
SELECT 'Meghalaya' AS state_name, 'South West Khasi Hills' AS name, 'meghalaya-south-west-khasi-hills' AS slug UNION ALL
SELECT 'Meghalaya' AS state_name, 'West Garo Hills' AS name, 'meghalaya-west-garo-hills' AS slug UNION ALL
SELECT 'Meghalaya' AS state_name, 'West Jaintia Hills' AS name, 'meghalaya-west-jaintia-hills' AS slug UNION ALL
SELECT 'Meghalaya' AS state_name, 'West Khasi Hills' AS name, 'meghalaya-west-khasi-hills' AS slug UNION ALL
SELECT 'Mizoram' AS state_name, 'Aizawl' AS name, 'mizoram-aizawl' AS slug UNION ALL
SELECT 'Mizoram' AS state_name, 'Champhai' AS name, 'mizoram-champhai' AS slug UNION ALL
SELECT 'Mizoram' AS state_name, 'Hnahthial' AS name, 'mizoram-hnahthial' AS slug UNION ALL
SELECT 'Mizoram' AS state_name, 'Khawzawl' AS name, 'mizoram-khawzawl' AS slug UNION ALL
SELECT 'Mizoram' AS state_name, 'Kolasib' AS name, 'mizoram-kolasib' AS slug UNION ALL
SELECT 'Mizoram' AS state_name, 'Lawngtlai' AS name, 'mizoram-lawngtlai' AS slug UNION ALL
SELECT 'Mizoram' AS state_name, 'Lunglei' AS name, 'mizoram-lunglei' AS slug UNION ALL
SELECT 'Mizoram' AS state_name, 'Mamit' AS name, 'mizoram-mamit' AS slug UNION ALL
SELECT 'Mizoram' AS state_name, 'Saiha' AS name, 'mizoram-saiha' AS slug UNION ALL
SELECT 'Mizoram' AS state_name, 'Saitual' AS name, 'mizoram-saitual' AS slug UNION ALL
SELECT 'Mizoram' AS state_name, 'Serchhip' AS name, 'mizoram-serchhip' AS slug UNION ALL
SELECT 'Nagaland' AS state_name, 'Chümoukedima' AS name, 'nagaland-ch-moukedima' AS slug UNION ALL
SELECT 'Nagaland' AS state_name, 'Dimapur' AS name, 'nagaland-dimapur' AS slug UNION ALL
SELECT 'Nagaland' AS state_name, 'Kiphire' AS name, 'nagaland-kiphire' AS slug UNION ALL
SELECT 'Nagaland' AS state_name, 'Kohima' AS name, 'nagaland-kohima' AS slug UNION ALL
SELECT 'Nagaland' AS state_name, 'Longleng' AS name, 'nagaland-longleng' AS slug UNION ALL
SELECT 'Nagaland' AS state_name, 'Mokokchung' AS name, 'nagaland-mokokchung' AS slug UNION ALL
SELECT 'Nagaland' AS state_name, 'Mon' AS name, 'nagaland-mon' AS slug UNION ALL
SELECT 'Nagaland' AS state_name, 'Niuland' AS name, 'nagaland-niuland' AS slug UNION ALL
SELECT 'Nagaland' AS state_name, 'Noklak' AS name, 'nagaland-noklak' AS slug UNION ALL
SELECT 'Nagaland' AS state_name, 'Peren' AS name, 'nagaland-peren' AS slug UNION ALL
SELECT 'Nagaland' AS state_name, 'Phek' AS name, 'nagaland-phek' AS slug UNION ALL
SELECT 'Nagaland' AS state_name, 'Shamator' AS name, 'nagaland-shamator' AS slug UNION ALL
SELECT 'Nagaland' AS state_name, 'Tseminyü' AS name, 'nagaland-tseminy' AS slug UNION ALL
SELECT 'Nagaland' AS state_name, 'Tuensang' AS name, 'nagaland-tuensang' AS slug UNION ALL
SELECT 'Nagaland' AS state_name, 'Wokha' AS name, 'nagaland-wokha' AS slug UNION ALL
SELECT 'Nagaland' AS state_name, 'Zunheboto' AS name, 'nagaland-zunheboto' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Angul' AS name, 'odisha-angul' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Boudh' AS name, 'odisha-boudh' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Bhadrak' AS name, 'odisha-bhadrak' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Balangir' AS name, 'odisha-balangir' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Bargarh' AS name, 'odisha-bargarh' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Balasore' AS name, 'odisha-balasore' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Cuttack' AS name, 'odisha-cuttack' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Debagarh' AS name, 'odisha-debagarh' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Dhenkanal' AS name, 'odisha-dhenkanal' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Ganjam' AS name, 'odisha-ganjam' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Gajapati' AS name, 'odisha-gajapati' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Jharsuguda' AS name, 'odisha-jharsuguda' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Jajpur' AS name, 'odisha-jajpur' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Jagatsinghpur' AS name, 'odisha-jagatsinghpur' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Khordha' AS name, 'odisha-khordha' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Kendujhar' AS name, 'odisha-kendujhar' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Kalahandi' AS name, 'odisha-kalahandi' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Kandhamal' AS name, 'odisha-kandhamal' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Koraput' AS name, 'odisha-koraput' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Kendrapara' AS name, 'odisha-kendrapara' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Malkangiri' AS name, 'odisha-malkangiri' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Mayurbhanj' AS name, 'odisha-mayurbhanj' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Nabarangpur' AS name, 'odisha-nabarangpur' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Nuapada' AS name, 'odisha-nuapada' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Nayagarh' AS name, 'odisha-nayagarh' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Puri' AS name, 'odisha-puri' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Rayagada' AS name, 'odisha-rayagada' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Sambalpur' AS name, 'odisha-sambalpur' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Subarnapur' AS name, 'odisha-subarnapur' AS slug UNION ALL
SELECT 'Odisha' AS state_name, 'Sundargarh' AS name, 'odisha-sundargarh' AS slug UNION ALL
SELECT 'Punjab' AS state_name, 'Amritsar' AS name, 'punjab-amritsar' AS slug UNION ALL
SELECT 'Punjab' AS state_name, 'Barnala' AS name, 'punjab-barnala' AS slug UNION ALL
SELECT 'Punjab' AS state_name, 'Bathinda' AS name, 'punjab-bathinda' AS slug UNION ALL
SELECT 'Punjab' AS state_name, 'Firozpur' AS name, 'punjab-firozpur' AS slug UNION ALL
SELECT 'Punjab' AS state_name, 'Faridkot' AS name, 'punjab-faridkot' AS slug UNION ALL
SELECT 'Punjab' AS state_name, 'Fatehgarh Sahib' AS name, 'punjab-fatehgarh-sahib' AS slug UNION ALL
SELECT 'Punjab' AS state_name, 'Fazilka' AS name, 'punjab-fazilka' AS slug UNION ALL
SELECT 'Punjab' AS state_name, 'Gurdaspur' AS name, 'punjab-gurdaspur' AS slug UNION ALL
SELECT 'Punjab' AS state_name, 'Hoshiarpur' AS name, 'punjab-hoshiarpur' AS slug UNION ALL
SELECT 'Punjab' AS state_name, 'Jalandhar' AS name, 'punjab-jalandhar' AS slug UNION ALL
SELECT 'Punjab' AS state_name, 'Kapurthala' AS name, 'punjab-kapurthala' AS slug UNION ALL
SELECT 'Punjab' AS state_name, 'Ludhiana' AS name, 'punjab-ludhiana' AS slug UNION ALL
SELECT 'Punjab' AS state_name, 'Malerkotla' AS name, 'punjab-malerkotla' AS slug UNION ALL
SELECT 'Punjab' AS state_name, 'Mansa' AS name, 'punjab-mansa' AS slug UNION ALL
SELECT 'Punjab' AS state_name, 'Moga' AS name, 'punjab-moga' AS slug UNION ALL
SELECT 'Punjab' AS state_name, 'Sri Muktsar Sahib' AS name, 'punjab-sri-muktsar-sahib' AS slug UNION ALL
SELECT 'Punjab' AS state_name, 'Pathankot' AS name, 'punjab-pathankot' AS slug UNION ALL
SELECT 'Punjab' AS state_name, 'Patiala' AS name, 'punjab-patiala' AS slug UNION ALL
SELECT 'Punjab' AS state_name, 'Rupnagar' AS name, 'punjab-rupnagar' AS slug UNION ALL
SELECT 'Punjab' AS state_name, 'Sahibzada Ajit Singh Nagar' AS name, 'punjab-sahibzada-ajit-singh-nagar' AS slug UNION ALL
SELECT 'Punjab' AS state_name, 'Sangrur' AS name, 'punjab-sangrur' AS slug UNION ALL
SELECT 'Punjab' AS state_name, 'Shahid Bhagat Singh Nagar' AS name, 'punjab-shahid-bhagat-singh-nagar' AS slug UNION ALL
SELECT 'Punjab' AS state_name, 'Tarn Taran' AS name, 'punjab-tarn-taran' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Ajmer' AS name, 'rajasthan-ajmer' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Alwar' AS name, 'rajasthan-alwar' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Bikaner' AS name, 'rajasthan-bikaner' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Barmer' AS name, 'rajasthan-barmer' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Banswara' AS name, 'rajasthan-banswara' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Bharatpur' AS name, 'rajasthan-bharatpur' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Baran' AS name, 'rajasthan-baran' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Bundi' AS name, 'rajasthan-bundi' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Bhilwara' AS name, 'rajasthan-bhilwara' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Churu' AS name, 'rajasthan-churu' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Chittorgarh' AS name, 'rajasthan-chittorgarh' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Dausa' AS name, 'rajasthan-dausa' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Dholpur' AS name, 'rajasthan-dholpur' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Dungarpur' AS name, 'rajasthan-dungarpur' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Sri Ganganagar' AS name, 'rajasthan-sri-ganganagar' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Hanumangarh' AS name, 'rajasthan-hanumangarh' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Jhunjhunu' AS name, 'rajasthan-jhunjhunu' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Jalore' AS name, 'rajasthan-jalore' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Jodhpur' AS name, 'rajasthan-jodhpur' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Jaipur' AS name, 'rajasthan-jaipur' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Jaisalmer' AS name, 'rajasthan-jaisalmer' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Jhalawar' AS name, 'rajasthan-jhalawar' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Karauli' AS name, 'rajasthan-karauli' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Kota' AS name, 'rajasthan-kota' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Nagaur' AS name, 'rajasthan-nagaur' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Pali' AS name, 'rajasthan-pali' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Pratapgarh' AS name, 'rajasthan-pratapgarh' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Rajsamand' AS name, 'rajasthan-rajsamand' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Sikar' AS name, 'rajasthan-sikar' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Sawai Madhopur' AS name, 'rajasthan-sawai-madhopur' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Sirohi' AS name, 'rajasthan-sirohi' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Tonk' AS name, 'rajasthan-tonk' AS slug UNION ALL
SELECT 'Rajasthan' AS state_name, 'Udaipur' AS name, 'rajasthan-udaipur' AS slug UNION ALL
SELECT 'Sikkim' AS state_name, 'East Sikkim' AS name, 'sikkim-east-sikkim' AS slug UNION ALL
SELECT 'Sikkim' AS state_name, 'North Sikkim' AS name, 'sikkim-north-sikkim' AS slug UNION ALL
SELECT 'Sikkim' AS state_name, 'Pakyong' AS name, 'sikkim-pakyong' AS slug UNION ALL
SELECT 'Sikkim' AS state_name, 'Soreng' AS name, 'sikkim-soreng' AS slug UNION ALL
SELECT 'Sikkim' AS state_name, 'South Sikkim' AS name, 'sikkim-south-sikkim' AS slug UNION ALL
SELECT 'Sikkim' AS state_name, 'West Sikkim' AS name, 'sikkim-west-sikkim' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Ariyalur' AS name, 'tamil-nadu-ariyalur' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Chengalpattu' AS name, 'tamil-nadu-chengalpattu' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Chennai' AS name, 'tamil-nadu-chennai' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Coimbatore' AS name, 'tamil-nadu-coimbatore' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Cuddalore' AS name, 'tamil-nadu-cuddalore' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Dharmapuri' AS name, 'tamil-nadu-dharmapuri' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Dindigul' AS name, 'tamil-nadu-dindigul' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Erode' AS name, 'tamil-nadu-erode' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Kallakurichi' AS name, 'tamil-nadu-kallakurichi' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Kanchipuram' AS name, 'tamil-nadu-kanchipuram' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Kanyakumari' AS name, 'tamil-nadu-kanyakumari' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Karur' AS name, 'tamil-nadu-karur' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Krishnagiri' AS name, 'tamil-nadu-krishnagiri' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Madurai' AS name, 'tamil-nadu-madurai' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Mayiladuthurai' AS name, 'tamil-nadu-mayiladuthurai' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Nagapattinam' AS name, 'tamil-nadu-nagapattinam' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Nilgiris' AS name, 'tamil-nadu-nilgiris' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Namakkal' AS name, 'tamil-nadu-namakkal' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Perambalur' AS name, 'tamil-nadu-perambalur' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Pudukkottai' AS name, 'tamil-nadu-pudukkottai' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Ramanathapuram' AS name, 'tamil-nadu-ramanathapuram' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Ranipet' AS name, 'tamil-nadu-ranipet' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Salem' AS name, 'tamil-nadu-salem' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Sivaganga' AS name, 'tamil-nadu-sivaganga' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Tenkasi' AS name, 'tamil-nadu-tenkasi' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Tiruppur' AS name, 'tamil-nadu-tiruppur' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Tiruchirappalli' AS name, 'tamil-nadu-tiruchirappalli' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Theni' AS name, 'tamil-nadu-theni' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Tirunelveli' AS name, 'tamil-nadu-tirunelveli' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Thanjavur' AS name, 'tamil-nadu-thanjavur' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Thoothukudi' AS name, 'tamil-nadu-thoothukudi' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Tirupattur' AS name, 'tamil-nadu-tirupattur' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Tiruvallur' AS name, 'tamil-nadu-tiruvallur' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Tiruvarur' AS name, 'tamil-nadu-tiruvarur' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Tiruvannamalai' AS name, 'tamil-nadu-tiruvannamalai' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Vellore' AS name, 'tamil-nadu-vellore' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Viluppuram' AS name, 'tamil-nadu-viluppuram' AS slug UNION ALL
SELECT 'Tamil Nadu' AS state_name, 'Virudhunagar' AS name, 'tamil-nadu-virudhunagar' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Adilabad' AS name, 'telangana-adilabad' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Bhadradri Kothagudem' AS name, 'telangana-bhadradri-kothagudem' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Hanamkonda' AS name, 'telangana-hanamkonda' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Hyderabad' AS name, 'telangana-hyderabad' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Jagtial' AS name, 'telangana-jagtial' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Jangaon' AS name, 'telangana-jangaon' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Jayashankar Bhupalpally' AS name, 'telangana-jayashankar-bhupalpally' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Jogulamba Gadwal' AS name, 'telangana-jogulamba-gadwal' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Kamareddy' AS name, 'telangana-kamareddy' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Karimnagar' AS name, 'telangana-karimnagar' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Khammam' AS name, 'telangana-khammam' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Kumuram Bheem Asifabad' AS name, 'telangana-kumuram-bheem-asifabad' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Mahabubabad' AS name, 'telangana-mahabubabad' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Mahbubnagar' AS name, 'telangana-mahbubnagar' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Mancherial' AS name, 'telangana-mancherial' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Medak' AS name, 'telangana-medak' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Medchal–Malkajgiri' AS name, 'telangana-medchal-malkajgiri' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Mulugu' AS name, 'telangana-mulugu' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Nalgonda' AS name, 'telangana-nalgonda' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Narayanpet' AS name, 'telangana-narayanpet' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Nagarkurnool' AS name, 'telangana-nagarkurnool' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Nirmal' AS name, 'telangana-nirmal' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Nizamabad' AS name, 'telangana-nizamabad' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Peddapalli' AS name, 'telangana-peddapalli' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Rajanna Sircilla' AS name, 'telangana-rajanna-sircilla' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Ranga Reddy' AS name, 'telangana-ranga-reddy' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Sangareddy' AS name, 'telangana-sangareddy' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Siddipet' AS name, 'telangana-siddipet' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Suryapet' AS name, 'telangana-suryapet' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Vikarabad' AS name, 'telangana-vikarabad' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Wanaparthy' AS name, 'telangana-wanaparthy' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Warangal' AS name, 'telangana-warangal' AS slug UNION ALL
SELECT 'Telangana' AS state_name, 'Yadadri Bhuvanagiri' AS name, 'telangana-yadadri-bhuvanagiri' AS slug UNION ALL
SELECT 'Tripura' AS state_name, 'Dhalai' AS name, 'tripura-dhalai' AS slug UNION ALL
SELECT 'Tripura' AS state_name, 'Gomati' AS name, 'tripura-gomati' AS slug UNION ALL
SELECT 'Tripura' AS state_name, 'Khowai' AS name, 'tripura-khowai' AS slug UNION ALL
SELECT 'Tripura' AS state_name, 'North Tripura' AS name, 'tripura-north-tripura' AS slug UNION ALL
SELECT 'Tripura' AS state_name, 'Sepahijala' AS name, 'tripura-sepahijala' AS slug UNION ALL
SELECT 'Tripura' AS state_name, 'South Tripura' AS name, 'tripura-south-tripura' AS slug UNION ALL
SELECT 'Tripura' AS state_name, 'Unakoti' AS name, 'tripura-unakoti' AS slug UNION ALL
SELECT 'Tripura' AS state_name, 'West Tripura' AS name, 'tripura-west-tripura' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Agra' AS name, 'uttar-pradesh-agra' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Aligarh' AS name, 'uttar-pradesh-aligarh' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Ambedkar Nagar' AS name, 'uttar-pradesh-ambedkar-nagar' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Amethi' AS name, 'uttar-pradesh-amethi' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Amroha' AS name, 'uttar-pradesh-amroha' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Auraiya' AS name, 'uttar-pradesh-auraiya' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Ayodhya' AS name, 'uttar-pradesh-ayodhya' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Azamgarh' AS name, 'uttar-pradesh-azamgarh' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Bagpat' AS name, 'uttar-pradesh-bagpat' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Bahraich' AS name, 'uttar-pradesh-bahraich' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Ballia' AS name, 'uttar-pradesh-ballia' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Balrampur' AS name, 'uttar-pradesh-balrampur' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Banda' AS name, 'uttar-pradesh-banda' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Barabanki' AS name, 'uttar-pradesh-barabanki' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Bareilly' AS name, 'uttar-pradesh-bareilly' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Basti' AS name, 'uttar-pradesh-basti' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Bhadohi' AS name, 'uttar-pradesh-bhadohi' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Bijnor' AS name, 'uttar-pradesh-bijnor' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Budaun' AS name, 'uttar-pradesh-budaun' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Bulandshahr' AS name, 'uttar-pradesh-bulandshahr' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Chandauli' AS name, 'uttar-pradesh-chandauli' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Chitrakoot' AS name, 'uttar-pradesh-chitrakoot' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Deoria' AS name, 'uttar-pradesh-deoria' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Etah' AS name, 'uttar-pradesh-etah' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Etawah' AS name, 'uttar-pradesh-etawah' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Farrukhabad' AS name, 'uttar-pradesh-farrukhabad' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Fatehpur' AS name, 'uttar-pradesh-fatehpur' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Firozabad' AS name, 'uttar-pradesh-firozabad' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Gautam Buddha Nagar' AS name, 'uttar-pradesh-gautam-buddha-nagar' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Ghaziabad' AS name, 'uttar-pradesh-ghaziabad' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Ghazipur' AS name, 'uttar-pradesh-ghazipur' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Gonda' AS name, 'uttar-pradesh-gonda' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Gorakhpur' AS name, 'uttar-pradesh-gorakhpur' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Hamirpur' AS name, 'uttar-pradesh-hamirpur' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Hapur' AS name, 'uttar-pradesh-hapur' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Hardoi' AS name, 'uttar-pradesh-hardoi' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Hathras' AS name, 'uttar-pradesh-hathras' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Jalaun' AS name, 'uttar-pradesh-jalaun' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Jaunpur' AS name, 'uttar-pradesh-jaunpur' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Jhansi' AS name, 'uttar-pradesh-jhansi' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Kannauj' AS name, 'uttar-pradesh-kannauj' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Kanpur Dehat' AS name, 'uttar-pradesh-kanpur-dehat' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Kanpur Nagar' AS name, 'uttar-pradesh-kanpur-nagar' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Kasganj' AS name, 'uttar-pradesh-kasganj' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Kaushambi' AS name, 'uttar-pradesh-kaushambi' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Kushinagar' AS name, 'uttar-pradesh-kushinagar' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Lakhimpur Kheri' AS name, 'uttar-pradesh-lakhimpur-kheri' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Lalitpur' AS name, 'uttar-pradesh-lalitpur' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Lucknow' AS name, 'uttar-pradesh-lucknow' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Maharajganj' AS name, 'uttar-pradesh-maharajganj' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Mahoba' AS name, 'uttar-pradesh-mahoba' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Mainpuri' AS name, 'uttar-pradesh-mainpuri' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Mathura' AS name, 'uttar-pradesh-mathura' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Mau' AS name, 'uttar-pradesh-mau' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Meerut' AS name, 'uttar-pradesh-meerut' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Mirzapur' AS name, 'uttar-pradesh-mirzapur' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Moradabad' AS name, 'uttar-pradesh-moradabad' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Muzaffarnagar' AS name, 'uttar-pradesh-muzaffarnagar' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Pilibhit' AS name, 'uttar-pradesh-pilibhit' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Pratapgarh' AS name, 'uttar-pradesh-pratapgarh' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Prayagraj' AS name, 'uttar-pradesh-prayagraj' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Raebareli' AS name, 'uttar-pradesh-raebareli' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Rampur' AS name, 'uttar-pradesh-rampur' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Saharanpur' AS name, 'uttar-pradesh-saharanpur' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Sambhal' AS name, 'uttar-pradesh-sambhal' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Sant Kabir Nagar' AS name, 'uttar-pradesh-sant-kabir-nagar' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Shahjahanpur' AS name, 'uttar-pradesh-shahjahanpur' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Shamli' AS name, 'uttar-pradesh-shamli' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Shravasti' AS name, 'uttar-pradesh-shravasti' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Siddharthnagar' AS name, 'uttar-pradesh-siddharthnagar' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Sitapur' AS name, 'uttar-pradesh-sitapur' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Sonbhadra' AS name, 'uttar-pradesh-sonbhadra' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Sultanpur' AS name, 'uttar-pradesh-sultanpur' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Unnao' AS name, 'uttar-pradesh-unnao' AS slug UNION ALL
SELECT 'Uttar Pradesh' AS state_name, 'Varanasi' AS name, 'uttar-pradesh-varanasi' AS slug UNION ALL
SELECT 'Uttarakhand' AS state_name, 'Almora' AS name, 'uttarakhand-almora' AS slug UNION ALL
SELECT 'Uttarakhand' AS state_name, 'Bageshwar' AS name, 'uttarakhand-bageshwar' AS slug UNION ALL
SELECT 'Uttarakhand' AS state_name, 'Chamoli' AS name, 'uttarakhand-chamoli' AS slug UNION ALL
SELECT 'Uttarakhand' AS state_name, 'Champawat' AS name, 'uttarakhand-champawat' AS slug UNION ALL
SELECT 'Uttarakhand' AS state_name, 'Dehradun' AS name, 'uttarakhand-dehradun' AS slug UNION ALL
SELECT 'Uttarakhand' AS state_name, 'Haridwar' AS name, 'uttarakhand-haridwar' AS slug UNION ALL
SELECT 'Uttarakhand' AS state_name, 'Nainital' AS name, 'uttarakhand-nainital' AS slug UNION ALL
SELECT 'Uttarakhand' AS state_name, 'Pauri Garhwal' AS name, 'uttarakhand-pauri-garhwal' AS slug UNION ALL
SELECT 'Uttarakhand' AS state_name, 'Pithoragarh' AS name, 'uttarakhand-pithoragarh' AS slug UNION ALL
SELECT 'Uttarakhand' AS state_name, 'Rudraprayag' AS name, 'uttarakhand-rudraprayag' AS slug UNION ALL
SELECT 'Uttarakhand' AS state_name, 'Tehri Garhwal' AS name, 'uttarakhand-tehri-garhwal' AS slug UNION ALL
SELECT 'Uttarakhand' AS state_name, 'Udham Singh Nagar' AS name, 'uttarakhand-udham-singh-nagar' AS slug UNION ALL
SELECT 'Uttarakhand' AS state_name, 'Uttarkashi' AS name, 'uttarakhand-uttarkashi' AS slug UNION ALL
SELECT 'West Bengal' AS state_name, 'Alipurduar' AS name, 'west-bengal-alipurduar' AS slug UNION ALL
SELECT 'West Bengal' AS state_name, 'Bankura' AS name, 'west-bengal-bankura' AS slug UNION ALL
SELECT 'West Bengal' AS state_name, 'Birbhum' AS name, 'west-bengal-birbhum' AS slug UNION ALL
SELECT 'West Bengal' AS state_name, 'Cooch Behar' AS name, 'west-bengal-cooch-behar' AS slug UNION ALL
SELECT 'West Bengal' AS state_name, 'Dakshin Dinajpur' AS name, 'west-bengal-dakshin-dinajpur' AS slug UNION ALL
SELECT 'West Bengal' AS state_name, 'Darjeeling' AS name, 'west-bengal-darjeeling' AS slug UNION ALL
SELECT 'West Bengal' AS state_name, 'Hooghly' AS name, 'west-bengal-hooghly' AS slug UNION ALL
SELECT 'West Bengal' AS state_name, 'Howrah' AS name, 'west-bengal-howrah' AS slug UNION ALL
SELECT 'West Bengal' AS state_name, 'Jalpaiguri' AS name, 'west-bengal-jalpaiguri' AS slug UNION ALL
SELECT 'West Bengal' AS state_name, 'Jhargram' AS name, 'west-bengal-jhargram' AS slug UNION ALL
SELECT 'West Bengal' AS state_name, 'Kalimpong' AS name, 'west-bengal-kalimpong' AS slug UNION ALL
SELECT 'West Bengal' AS state_name, 'Kolkata' AS name, 'west-bengal-kolkata' AS slug UNION ALL
SELECT 'West Bengal' AS state_name, 'Maldah' AS name, 'west-bengal-maldah' AS slug UNION ALL
SELECT 'West Bengal' AS state_name, 'Murshidabad' AS name, 'west-bengal-murshidabad' AS slug UNION ALL
SELECT 'West Bengal' AS state_name, 'Nadia' AS name, 'west-bengal-nadia' AS slug UNION ALL
SELECT 'West Bengal' AS state_name, 'North 24 Parganas' AS name, 'west-bengal-north-24-parganas' AS slug UNION ALL
SELECT 'West Bengal' AS state_name, 'Paschim Bardhaman' AS name, 'west-bengal-paschim-bardhaman' AS slug UNION ALL
SELECT 'West Bengal' AS state_name, 'Paschim Medinipur' AS name, 'west-bengal-paschim-medinipur' AS slug UNION ALL
SELECT 'West Bengal' AS state_name, 'Purba Bardhaman' AS name, 'west-bengal-purba-bardhaman' AS slug UNION ALL
SELECT 'West Bengal' AS state_name, 'Purba Medinipur' AS name, 'west-bengal-purba-medinipur' AS slug UNION ALL
SELECT 'West Bengal' AS state_name, 'Purulia' AS name, 'west-bengal-purulia' AS slug UNION ALL
SELECT 'West Bengal' AS state_name, 'South 24 Parganas' AS name, 'west-bengal-south-24-parganas' AS slug UNION ALL
SELECT 'West Bengal' AS state_name, 'Uttar Dinajpur' AS name, 'west-bengal-uttar-dinajpur' AS slug UNION ALL
SELECT 'Andaman and Nicobar Islands' AS state_name, 'Nicobar' AS name, 'andaman-and-nicobar-islands-nicobar' AS slug UNION ALL
SELECT 'Andaman and Nicobar Islands' AS state_name, 'North and Middle Andaman' AS name, 'andaman-and-nicobar-islands-north-and-middle-andaman' AS slug UNION ALL
SELECT 'Andaman and Nicobar Islands' AS state_name, 'South Andaman' AS name, 'andaman-and-nicobar-islands-south-andaman' AS slug UNION ALL
SELECT 'Chandigarh' AS state_name, 'Chandigarh' AS name, 'chandigarh-chandigarh' AS slug UNION ALL
SELECT 'Dadra and Nagar Haveli and Daman and Diu' AS state_name, 'Daman' AS name, 'dadra-and-nagar-haveli-and-daman-and-diu-daman' AS slug UNION ALL
SELECT 'Dadra and Nagar Haveli and Daman and Diu' AS state_name, 'Diu' AS name, 'dadra-and-nagar-haveli-and-daman-and-diu-diu' AS slug UNION ALL
SELECT 'Dadra and Nagar Haveli and Daman and Diu' AS state_name, 'Dadra and Nagar Haveli' AS name, 'dadra-and-nagar-haveli-and-daman-and-diu-dadra-and-nagar-haveli' AS slug UNION ALL
SELECT 'Jammu and Kashmir' AS state_name, 'Anantnag' AS name, 'jammu-and-kashmir-anantnag' AS slug UNION ALL
SELECT 'Jammu and Kashmir' AS state_name, 'Budgam' AS name, 'jammu-and-kashmir-budgam' AS slug UNION ALL
SELECT 'Jammu and Kashmir' AS state_name, 'Bandipore' AS name, 'jammu-and-kashmir-bandipore' AS slug UNION ALL
SELECT 'Jammu and Kashmir' AS state_name, 'Baramulla' AS name, 'jammu-and-kashmir-baramulla' AS slug UNION ALL
SELECT 'Jammu and Kashmir' AS state_name, 'Doda' AS name, 'jammu-and-kashmir-doda' AS slug UNION ALL
SELECT 'Jammu and Kashmir' AS state_name, 'Ganderbal' AS name, 'jammu-and-kashmir-ganderbal' AS slug UNION ALL
SELECT 'Jammu and Kashmir' AS state_name, 'Jammu' AS name, 'jammu-and-kashmir-jammu' AS slug UNION ALL
SELECT 'Jammu and Kashmir' AS state_name, 'Kathua' AS name, 'jammu-and-kashmir-kathua' AS slug UNION ALL
SELECT 'Jammu and Kashmir' AS state_name, 'Kishtwar' AS name, 'jammu-and-kashmir-kishtwar' AS slug UNION ALL
SELECT 'Jammu and Kashmir' AS state_name, 'Kulgam' AS name, 'jammu-and-kashmir-kulgam' AS slug UNION ALL
SELECT 'Jammu and Kashmir' AS state_name, 'Kupwara' AS name, 'jammu-and-kashmir-kupwara' AS slug UNION ALL
SELECT 'Jammu and Kashmir' AS state_name, 'Poonch' AS name, 'jammu-and-kashmir-poonch' AS slug UNION ALL
SELECT 'Jammu and Kashmir' AS state_name, 'Pulwama' AS name, 'jammu-and-kashmir-pulwama' AS slug UNION ALL
SELECT 'Jammu and Kashmir' AS state_name, 'Rajouri' AS name, 'jammu-and-kashmir-rajouri' AS slug UNION ALL
SELECT 'Jammu and Kashmir' AS state_name, 'Ramban' AS name, 'jammu-and-kashmir-ramban' AS slug UNION ALL
SELECT 'Jammu and Kashmir' AS state_name, 'Reasi' AS name, 'jammu-and-kashmir-reasi' AS slug UNION ALL
SELECT 'Jammu and Kashmir' AS state_name, 'Samba' AS name, 'jammu-and-kashmir-samba' AS slug UNION ALL
SELECT 'Jammu and Kashmir' AS state_name, 'Shopian' AS name, 'jammu-and-kashmir-shopian' AS slug UNION ALL
SELECT 'Jammu and Kashmir' AS state_name, 'Srinagar' AS name, 'jammu-and-kashmir-srinagar' AS slug UNION ALL
SELECT 'Jammu and Kashmir' AS state_name, 'Udhampur' AS name, 'jammu-and-kashmir-udhampur' AS slug UNION ALL
SELECT 'Ladakh' AS state_name, 'Kargil' AS name, 'ladakh-kargil' AS slug UNION ALL
SELECT 'Ladakh' AS state_name, 'Leh' AS name, 'ladakh-leh' AS slug UNION ALL
SELECT 'Lakshadweep' AS state_name, 'Lakshadweep' AS name, 'lakshadweep-lakshadweep' AS slug UNION ALL
SELECT 'Delhi' AS state_name, 'Central Delhi' AS name, 'delhi-central-delhi' AS slug UNION ALL
SELECT 'Delhi' AS state_name, 'East Delhi' AS name, 'delhi-east-delhi' AS slug UNION ALL
SELECT 'Delhi' AS state_name, 'New Delhi' AS name, 'delhi-new-delhi' AS slug UNION ALL
SELECT 'Delhi' AS state_name, 'North Delhi' AS name, 'delhi-north-delhi' AS slug UNION ALL
SELECT 'Delhi' AS state_name, 'North East Delhi' AS name, 'delhi-north-east-delhi' AS slug UNION ALL
SELECT 'Delhi' AS state_name, 'North West Delhi' AS name, 'delhi-north-west-delhi' AS slug UNION ALL
SELECT 'Delhi' AS state_name, 'Shahdara district' AS name, 'delhi-shahdara-district' AS slug UNION ALL
SELECT 'Delhi' AS state_name, 'South Delhi' AS name, 'delhi-south-delhi' AS slug UNION ALL
SELECT 'Delhi' AS state_name, 'South East Delhi' AS name, 'delhi-south-east-delhi' AS slug UNION ALL
SELECT 'Delhi' AS state_name, 'South West Delhi' AS name, 'delhi-south-west-delhi' AS slug UNION ALL
SELECT 'Delhi' AS state_name, 'West Delhi' AS name, 'delhi-west-delhi' AS slug UNION ALL
SELECT 'Puducherry' AS state_name, 'Karaikal' AS name, 'puducherry-karaikal' AS slug UNION ALL
SELECT 'Puducherry' AS state_name, 'Mahé' AS name, 'puducherry-mah' AS slug UNION ALL
SELECT 'Puducherry' AS state_name, 'Puducherry' AS name, 'puducherry-puducherry' AS slug UNION ALL
SELECT 'Puducherry' AS state_name, 'Yanam' AS name, 'puducherry-yanam' AS slug
) AS source ON states.name = source.state_name;

-- States: 36 | District/city rows: 762
