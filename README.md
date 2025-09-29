# Lab4_3ISC_ICS2609

## Lab Act 4 (Updates done from Lab Act 3)

EXPLANATION OF EACH JOIN:
--
1. Inner Join
- whatever row is on the LEFT table, it shows on a matching row/s on the RIGHT table
2. Left Join
- returns all rows from the LEFT table and only matching rows from the RIGHT table (null for non-matching right row/s)
3. Right Join
- returns all rows from the RIGHT table and only matching rows from the LEFT table (null for non-matching left row/s)
4. Full Outer Join
- returns all rows from both tables, showing NULLs where there are no matches on either side/table
5. Cross Join
- returns all possible combinations ("multiplier effect" join)
6. Self Join
- a table is joined by itself using alias (AS) for the same table to compare/combine data within the same table
7. Left Join + Subquery
- left join combined with a subquery (nested query) to aggregate data from related tables while still preserving rows from the left table

LIST OF API ENDPOINTS & PURPOSE:
--
1. GET /api/reports/users-with-roles
	- Uses INNER JOIN to show users and their assigned roles
	- Returns user ID, email, and role names
	- Orders by user ID and role name

2. GET /api/reports/users-with-profiles
	- Uses LEFT JOIN to show all users and their profile information
	- Returns user ID, email, phone, city, and country
	- Shows all users even if they don't have profile data

3. GET /api/reports/roles-right-join
	- Uses RIGHT JOIN to show all roles and their assigned users
	- Returns role name, user ID, and email
	- Shows all roles even if no users are assigned to them

4. GET /api/reports/profiles-full-outer
	- Uses FULL OUTER JOIN (via UNION) to show all users and profiles
	- Returns user ID, email, and profile ID
	- Shows all users and all profiles, even where there's no match

5. GET /api/reports/user-role-combos
	- Uses CROSS JOIN to show all possible user-role combinations
	- Returns user ID, email, and role name
	- Shows every possible combination regardless of actual assignments

6. GET /api/reports/referrals
	- Uses SELF JOIN to show user referral relationships
	- Returns referrer and referred user details with timestamps
	- Shows who referred whom and when

7. GET /api/reports/latest-login
	- Uses LEFT JOIN to show users' login activity
	- Returns user ID, email, IP address, and login timestamp
	- Shows login audit information for all users






