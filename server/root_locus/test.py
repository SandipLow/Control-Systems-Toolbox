import control as ct
import matplotlib.pyplot as plt

num = [1]
den = [1, 3, 2]

sys = ct.tf(num, den)

plt.figure(figsize=(8, 6))
ct.root_locus_plot(sys, grid=True)

plt.title('Root Locus Diagram')
plt.xlabel('Real Axis (seconds^-1)')
plt.ylabel('Imaginary Axis (seconds^-1)')
plt.show()