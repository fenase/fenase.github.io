using System.Collections.Generic;
using BigExcelCreator.ClassAttributes;

public static class DepartmentOptions
{
    public static int DepartmentCount => 2;
}

public class Employee
{
    [ExcelListValidator(typeof(DepartmentOptions), nameof(DepartmentOptions.DepartmentCount))]
    public string Department { get; set; } = string.Empty;
}
