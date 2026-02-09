# fix_os_import.py
with open('app.py', 'r') as f:
    content = f.read()

# Find the extract endpoint
import_lines = []
lines = content.split('\n')
for i, line in enumerate(lines):
    if 'def extract_clothing_features' in line:
        print(f'Found extract endpoint at line {i+1}')
        # Check if os is imported in this function
        for j in range(i, min(i+50, len(lines))):
            if 'import os' in lines[j] and 'def ' not in lines[j] and '@app.route' not in lines[j]:
                print(f'Found os import at line {j+1}')
                break
        else:
            print('No os import found in extract endpoint')
            # Add import at the beginning of function
            # Find the function body start
            for j in range(i+1, min(i+10, len(lines))):
                if lines[j].strip() and not lines[j].strip().startswith('#'):
                    # This should be the first line of function body
                    lines.insert(j, '    import os')
                    print(f'Added os import at line {j+1}')
                    break
        break

# Write back
with open('app.py', 'w') as f:
    f.write('\n'.join(lines))
print('Fixed os import')
