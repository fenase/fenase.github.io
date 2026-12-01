using System.Collections.Generic;
using BigExcelCreator.ClassAttributes;

public static class DepartmentOptions
{
    public static IEnumerable<string> DirectEmployees => new[] { "Engineering", "Finance" };
}

public class Employee
{
    [ExcelListValidator(typeof(DepartmentOptions), nameof(DepartmentOptions.DirectEmployees))]
    public string Department { get; set; } = string.Empty;
}
